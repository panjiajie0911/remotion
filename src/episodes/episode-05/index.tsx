import { Video } from "@remotion/media";
import { EpisodeShell, createEpisodeCover } from "../../design-system";
import { SeriesIntro } from "../../components/intro/SeriesIntro";
import { theme } from "../../lib/theme";
import { EPISODE05_META } from "./meta";
import { EPISODE05_INTRO_DURATION, FIRST_CLIP_DURATION } from "./timeline";
import { AutoSubtitles } from "../../design-system/AutoSubtitles";
import captions from "./script/subtitles/第1期.mp4.json";
import firstClip from "./assets/第1期.mp4";

export {
  EPISODE05_DURATION,
  EPISODE05_FPS,
  EPISODE05_INTRO_DURATION,
} from "./timeline";
export const EPISODE05_ID = EPISODE05_META.id;
export const Episode05Cover = createEpisodeCover(EPISODE05_META);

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
    ]}
  />
);

export default Episode05;
