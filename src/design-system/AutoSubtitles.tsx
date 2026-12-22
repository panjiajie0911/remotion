import type { Caption } from "@remotion/captions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { VideoCaption } from "./VideoCaption";

export const AutoSubtitles = ({ captions }: { captions: Caption[] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame * 1000) / fps;
  const cue = captions.find((c) => c.startMs <= ms && ms < c.endMs);
  if (!cue) return null;
  return (
    <VideoCaption
      text={cue.text}
      from={Math.round((cue.startMs * fps) / 1000)}
      until={Math.round((cue.endMs * fps) / 1000)}
    />
  );
};
