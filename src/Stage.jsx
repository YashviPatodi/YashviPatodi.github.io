import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import Flow from './Flow.jsx';
import Screen from './Screen.jsx';
import {Stretch} from './Wave.jsx';

export default ({now, playing, onPlay, onEject}) => (
  <div className="stage" data-on={now?.id}>
    {now ? <Screen key={now.id} p={now} playing={playing} onEject={onEject} /> : (
      <div className="lobby">
        <div className="hello">
          <Heading level={1} type="display-1" color="inherit"><Stretch>Volume One.</Stretch></Heading>
          <Text as="p" display="block" type="large" color="inherit">Yashvi Patodi, AI/ML engineer. Every track on this album is a working website. Press play and see if you can break one.</Text>
        </div>
        <Flow onPlay={onPlay} />
      </div>
    )}
  </div>
);
