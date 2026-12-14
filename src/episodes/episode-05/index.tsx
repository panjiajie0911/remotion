import {SeriesIntro} from "../../components/intro/SeriesIntro";
import {createEpisodeCover, EpisodeShell} from "../../design-system";
import {theme} from "../../lib/theme";
import {EPISODE05_META} from "./meta";
import {EPISODE05_DURATION, EPISODE05_FPS, EPISODE05_INTRO_DURATION} from "./timeline";

export const EPISODE05_ID = EPISODE05_META.id;
export {EPISODE05_DURATION, EPISODE05_FPS};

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
          hook={EPISODE05_META.hook}
          avatarSize={EPISODE05_META.avatarSize ?? theme.layout.avatar}
        />
      ),
    }}
    scenes={[]}
  />
);

export default Episode05;
