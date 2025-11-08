import * as React from "react";
import { useEffect, useState, useRef } from "react";
import "@livekit/components-styles";
import {
  LiveKitRoom,
  BarVisualizer,
  RoomAudioRenderer,
  useRoomContext,
  useTracks,
} from "@livekit/components-react";
import { Track, ParticipantKind } from "livekit-client";
import type { RemoteTrack } from "livekit-client";
import { Phone, Mic, MicOff } from "lucide-react";
import { RoomConnectionInfo } from "@/lib/livekit/livekit";
import { supabase } from "@/lib/supabase/client";
import { Button } from "@/components/core/button";

interface VoiceAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  connectionInfo: RoomConnectionInfo | null;
}

function VoiceAgentContent({ onClose, roomName }: { onClose: () => void; roomName: string }) {
  const room = useRoomContext();
  const [isPushingToTalk, setIsPushingToTalk] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [agentState, setAgentState] = useState<"connecting" | "ready" | "listening" | "speaking">("connecting");
  const hasStartedRef = useRef(false);

  // Get the agent's audio track for visualization
  const agentTracks = useTracks(
    [{ source: Track.Source.Microphone, withPlaceholder: false }],
    {
      onlySubscribed: true,
    }
  );
  
  const agentAudioTrack = agentTracks.find(
    (t) => t.participant.kind === ParticipantKind.AGENT
  );

  // Ensure microphone track is published and unmuted
  useEffect(() => {
    if (!room) return;

    const ensureMicrophoneTrack = async () => {
      const localParticipant = room.localParticipant;
      
      // Check if microphone track exists
      let micPublication = localParticipant.getTrackPublication(Track.Source.Microphone);
      
      if (!micPublication) {
        console.log("No microphone track found, creating one...");
        try {
          await localParticipant.setMicrophoneEnabled(true);
          micPublication = localParticipant.getTrackPublication(Track.Source.Microphone);
        } catch (error) {
          console.error("Failed to enable microphone:", error);
          return;
        }
      }

      if (micPublication && micPublication.isMuted) {
        console.log("Unmuting microphone track");
        await micPublication.unmute();
      }

      setAgentState("ready");
    };

    ensureMicrophoneTrack();
  }, [room]);

  const handlePushToTalkStart = async () => {
    if (!room || isPushingToTalk) return;
    
    console.log("Push to talk started");
    setIsPushingToTalk(true);
    setAgentState("listening");
    
    try {
      // Ensure microphone is unmuted
      const localParticipant = room.localParticipant;
      const micPublication = localParticipant.getTrackPublication(Track.Source.Microphone);
      
      if (!micPublication) {
        console.error("No microphone track available");
        setIsPushingToTalk(false);
        setAgentState("ready");
        return;
      }

      if (micPublication.isMuted) {
        await micPublication.unmute();
        console.log("Unmuted microphone for push-to-talk");
      }

      // Find agent participant
      const agentParticipant = [...room.remoteParticipants.values()].find(
        (p) => p.kind === ParticipantKind.AGENT
      );
      
      if (agentParticipant) {
        console.log("Starting turn with agent:", agentParticipant.identity);
        await room.localParticipant.performRpc({
          destinationIdentity: agentParticipant.identity,
          method: "start_turn",
          payload: "",
        });
      } else {
        console.error("No agent participant found");
        setIsPushingToTalk(false);
        setAgentState("ready");
      }
    } catch (error) {
      console.error("Error starting turn:", error);
      setIsPushingToTalk(false);
      setAgentState("ready");
    }
  };
  
  const handlePushToTalkEnd = async () => {
    if (!room || !isPushingToTalk) return;
    
    console.log("Push to talk ended");
    setIsPushingToTalk(false);
    setAgentState("ready");
    
    try {
      const agentParticipant = [...room.remoteParticipants.values()].find(
        (p) => p.kind === ParticipantKind.AGENT
      );
      
      if (agentParticipant) {
        console.log("Ending turn with agent:", agentParticipant.identity);
        await room.localParticipant.performRpc({
          destinationIdentity: agentParticipant.identity,
          method: "end_turn",
          payload: "",
        });
      }
    } catch (error) {
      console.error("Error ending turn:", error);
    }
  };

  // Handle mute toggle (separate from push-to-talk)
  const handleMuteToggle = async () => {
    if (!room) return;

    const localParticipant = room.localParticipant;
    const audioTrack = localParticipant.getTrackPublication(Track.Source.Microphone);

    if (!audioTrack) return;

    await (isMuted ? audioTrack.unmute() : audioTrack.mute());
    setIsMuted((prev) => !prev);
  };

  // Handle call end
  const handleEndCall = async () => {
    if (room) {
      await room.disconnect();
    }
    
    // Delete the room from the server
    try {
      const { error } = await supabase.functions.invoke('delete-room', {
        body: { roomName },
      });
      
      if (error) {
        console.error('Error deleting room:', error);
      }
    } catch (error) {
      console.error('Failed to delete room:', error);
    }
    
    onClose();
  };

  // Get display text based on state
  const getStateText = () => {
    if (isPushingToTalk) return "Recording...";

    const labels: Record<typeof agentState, string> = {
      connecting: "Connecting...",
      ready: "Ready - Hold button to talk",
      listening: "Agent is listening",
      speaking: "Agent is speaking",
    };

    return labels[agentState];
  };

  // Monitor agent speaking state
  useEffect(() => {
    if (!room) return;

    const handleTrackSubscribed = (track: RemoteTrack) => {
      if (track.kind === Track.Kind.Audio) {
        setAgentState("speaking");
      }
    };

    const handleTrackUnsubscribed = () => {
      if (!isPushingToTalk) {
        setAgentState("ready");
      }
    };

    room.on("trackSubscribed", handleTrackSubscribed);
    room.on("trackUnsubscribed", handleTrackUnsubscribed);

    return () => {
      room.off("trackSubscribed", handleTrackSubscribed);
      room.off("trackUnsubscribed", handleTrackUnsubscribed);
    };
  }, [room, isPushingToTalk]);

  const showInstruction = !hasStartedRef.current && agentState === "connecting";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <RoomAudioRenderer />
      
      <div className="relative w-full max-w-2xl mx-4 p-8 bg-background rounded-2xl shadow-elevated">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-display italic text-primary mb-2">
            Voice Agent
          </h2>
          <p className="text-lg text-muted-foreground">{getStateText()}</p>
        </div>

        {/* Audio Visualizer */}
        <div className="mb-8 h-32 flex items-center justify-center">
          {agentAudioTrack ? (
            <BarVisualizer
              state={agentState === "speaking" ? "speaking" : "listening"}
              barCount={7}
              trackRef={agentAudioTrack}
              className="w-full h-full"
            />
          ) : (
            <div className="text-muted-foreground">
              {agentState === "connecting" ? "Connecting..." : "Ready to talk"}
            </div>
          )}
        </div>

        {/* Push-to-Talk Button */}
        <div className="flex flex-col items-center mb-8">
          {showInstruction && (
            <p className="text-sm text-muted-foreground mb-4 text-center">
              Hold the button below to speak
            </p>
          )}
          
          <button
            onMouseDown={handlePushToTalkStart}
            onMouseUp={handlePushToTalkEnd}
            onMouseLeave={handlePushToTalkEnd}
            onTouchStart={handlePushToTalkStart}
            onTouchEnd={handlePushToTalkEnd}
            className={`w-32 h-32 rounded-full transition-all duration-200 flex items-center justify-center ${
              isPushingToTalk
                ? "bg-red-500 scale-95 shadow-lg"
                : "bg-primary hover:bg-primary/90 shadow-elevated"
            } ${agentState === "connecting" ? "opacity-50 cursor-not-allowed" : ""}`}
            disabled={agentState === "connecting"}
          >
            <Mic className="w-12 h-12 text-primary-foreground" />
          </button>
          
          <p className="mt-4 text-xs text-muted-foreground text-center">
            {isPushingToTalk ? "Release to let agent respond" : "Press and hold to talk"}
          </p>
        </div>

        {/* Control Buttons */}
        <div className="flex gap-4 justify-center">
          <Button
            variant="outline"
            size="lg"
            onClick={handleMuteToggle}
            className="gap-2"
            disabled={agentState === "connecting"}
          >
            {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            {isMuted ? "Unmute" : "Mute"}
          </Button>
          
          <Button
            variant="destructive"
            size="lg"
            onClick={handleEndCall}
            className="gap-2"
          >
            <Phone className="w-5 h-5" />
            End Call
          </Button>
        </div>
      </div>
    </div>
  );
}

export function VoiceAgentModal({ isOpen, onClose, connectionInfo }: VoiceAgentModalProps) {
  if (!isOpen || !connectionInfo) return null;

  return (
    <LiveKitRoom
      token={connectionInfo.token}
      serverUrl={connectionInfo.livekitUrl}
      connect={true}
      audio={true}
      video={false}
      onDisconnected={onClose}
    >
      <VoiceAgentContent onClose={onClose} roomName={connectionInfo.roomName} />
    </LiveKitRoom>
  );
}