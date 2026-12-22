import { AbsoluteFill } from "remotion";
import { Video } from "@remotion/media";
import { EpisodeShell, createEpisodeCover } from "../../design-system";
import { SeriesIntro } from "../../components/intro/SeriesIntro";
import { theme } from "../../lib/theme";
import { EPISODE05_META } from "./meta";
import {
  EPISODE05_INTRO_DURATION,
  FIRST_CLIP_DURATION,
  SECOND_CLIP_DURATION,
  THIRD_CLIP_DURATION,
  TITLE_CARD_DURATION,
} from "./timeline";
import { AutoSubtitles } from "../../design-system/AutoSubtitles";
import captions from "./script/subtitles/第1段.mp4.json";
import secondCaptions from "./script/subtitles/第2段.mp4.json";
import thirdCaptions from "./script/subtitles/第3段.mp4.json";
import thirdClip from "./assets/第3段.mp4";
import secondClip from "./assets/第2段.mp4";
import firstClip from "./assets/第1段.mp4";

export {
  EPISODE05_DURATION,
  EPISODE05_FPS,
  EPISODE05_INTRO_DURATION,
} from "./timeline";
export const EPISODE05_ID = EPISODE05_META.id;
export const Episode05Cover = createEpisodeCover(EPISODE05_META);

const titleCard = (name: string) => ({
  name,
  durationInFrames: TITLE_CARD_DURATION,
  node: (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontSize: 80,
        letterSpacing: 6,
        lineHeight: 1,
      }}
    >
      {name}
    </AbsoluteFill>
  ),
});

export const Episode05 = () => (
  <EpisodeShell
    background={theme.palette.night}
    intro={{
      name: "统一片头",
      durationInFrames: EPISODE05_INTRO_DURATION,
      node: (
        <SeriesIntro
          eyebrow={`${EPISODE05_META.numberLabel} · ${EPISODE05_META.seriesLabel}`}
          title={EPISODE05_META.title}
          emphasisWords={EPISODE05_META.emphasisWords}
          avatarSize={EPISODE05_META.avatarSize ?? theme.layout.avatar}
        />
      ),
    }}
    scenes={[
      {
        name: "第一段",
        durationInFrames: FIRST_CLIP_DURATION,
        premountFor: 30,
        node: (
          <>
            <Video
              src={firstClip}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
            <AutoSubtitles captions={captions} />
          </>
        ),
      },
      titleCard("《平庸之恶》"),
      {
        name: "第二段",
        durationInFrames: SECOND_CLIP_DURATION,
        premountFor: 30,
        node: (
          <>
            <Video
              src={secondClip}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
            <AutoSubtitles captions={secondCaptions} />
          </>
        ),
      },
      titleCard("《弱者挥刀向更弱者》"),
      {
        name: "第三段",
        durationInFrames: THIRD_CLIP_DURATION,
        premountFor: 30,
        node: (
          <>
            <Video
              src={thirdClip}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
            <AutoSubtitles captions={thirdCaptions} />
          </>
        ),
      },
    ]}
  />
);

export default Episode05;
