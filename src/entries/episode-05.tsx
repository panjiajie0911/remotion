import {Composition, registerRoot} from "remotion";
import {Episode05, Episode05Cover, EPISODE05_DURATION, EPISODE05_FPS, EPISODE05_ID} from "../episodes/episode-05";

const Root = () => (
  <>
    <Composition
      id={EPISODE05_ID}
      component={Episode05}
      durationInFrames={EPISODE05_DURATION}
      fps={EPISODE05_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="Episode05Cover"
      component={Episode05Cover}
      durationInFrames={1}
      fps={EPISODE05_FPS}
      width={1080}
      height={1920}
    />
  </>
);

registerRoot(Root);
