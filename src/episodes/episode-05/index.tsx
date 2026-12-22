import {EpisodeShell, createEpisodeCover} from "../../design-system";
import {SeriesIntro, SERIES_INTRO_DURATION} from "../../components/intro/SeriesIntro";
import {theme} from "../../lib/theme";
import {EPISODE05_META} from "./meta";

export const EPISODE05_ID = EPISODE05_META.id;
export const EPISODE05_FPS = 30;
export const EPISODE05_INTRO_DURATION = SERIES_INTRO_DURATION;
export const EPISODE05_DURATION = EPISODE05_INTRO_DURATION;
export const Episode05Cover = createEpisodeCover(EPISODE05_META);

export const Episode05 = () => <EpisodeShell background={theme.palette.night} intro={{name: "统一片头", durationInFrames: EPISODE05_INTRO_DURATION, node: <SeriesIntro eyebrow={`${EPISODE05_META.numberLabel} · ${EPISODE05_META.seriesLabel}`} title={EPISODE05_META.title} emphasisWords={EPISODE05_META.emphasisWords} avatarSize={EPISODE05_META.avatarSize ?? theme.layout.avatar} />}} scenes={[]} />;

export default Episode05;
