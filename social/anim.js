(() => {
  const DURATION = 5400;
  const STILL = 1600;
  const animations = [];
  const motion = (selector, keyframes) => {
    const animation = document.querySelector(selector).animate(
      keyframes.map(([ms, styles]) => ({ offset: ms / DURATION, ...styles })),
      { duration: DURATION, fill: 'both' }
    );
    animation.pause();
    animations.push(animation);
  };

  const sealed = 'translate(-50%,-47%) rotate(-8deg)';
  const tense = 'translate(-50%,-47%) rotate(-8.6deg) scale(.989)';
  const impact = 'translate(-50%,-46%) rotate(-7.2deg) scale(1.026)';
  const cracked = 'translate(-50%,-46%) rotate(-7.5deg) scale(1.018)';

  motion('.object', [
    [0, {transform:sealed, opacity:1}], [975, {transform:sealed, opacity:1}],
    [1250, {transform:tense, opacity:1}], [1390, {transform:impact, opacity:1}],
    [1600, {transform:cracked, opacity:1}], [3750, {transform:cracked, opacity:1}],
    [4180, {transform:cracked, opacity:0}], [4210, {transform:sealed, opacity:0}],
    [4750, {transform:sealed, opacity:1}], [DURATION, {transform:sealed, opacity:1}]
  ]);
  motion('.seal svg', [
    [0, {transform:'none', opacity:1}], [975, {transform:'none', opacity:1}],
    [1250, {transform:'scale(.94, .97)', opacity:1}], [1290, {transform:'scale(.94, .97)', opacity:1}],
    [1310, {transform:'none', opacity:0}], [4190, {transform:'none', opacity:0}],
    [4210, {transform:'none', opacity:1}], [DURATION, {transform:'none', opacity:1}]
  ]);

  function fragment(selector, snap, suspended, settled, snapOpacity, settledOpacity) {
    const at = (transform, opacity) => ({transform, opacity});
    motion(selector, [
      [0, at('none',0)], [1289, at('none',0)], [1290, at('none',1)],
      [1420, at(snap,snapOpacity)], [1600, at(suspended,snapOpacity)], [2070, at(suspended,snapOpacity)],
      [2490, at(settled,settledOpacity)], [4190, at(settled,settledOpacity)],
      [4210, at('none',0)], [DURATION, at('none',0)]
    ]);
  }
  fragment('.bite-a', 'translate(-7%, -3%) rotate(-20deg)', 'translate(-14%, -7%) rotate(-28deg)', 'translate(-16%, 9%) rotate(-36deg)', 1, 1);
  fragment('.bite-b', 'translate(12%, 4%) rotate(17deg)', 'translate(17%, 8%) rotate(25deg)', 'translate(23%, 21%) rotate(34deg)', 1, 1);
  fragment('.chips', 'translate(1%, 4%) rotate(11deg) scale(1.23)', 'translate(1%, 9%) rotate(14deg) scale(1.52)', 'translate(4%, 31%) rotate(41deg) scale(1.5)', 1, 0);

  motion('.sliver', [
    [0, {opacity:0}], [1290, {opacity:0}], [1530, {opacity:.68}], [4190, {opacity:.68}],
    [4210, {opacity:0}], [DURATION, {opacity:0}]
  ]);
  motion('.flap', [
    [0, {transform:'none'}], [1480, {transform:'none'}], [1600, {transform:'rotateX(19deg)'}],
    [2070, {transform:'rotateX(19deg)'}], [2580, {transform:'rotateX(28deg)'}],
    [4190, {transform:'rotateX(28deg)'}], [4210, {transform:'none'}], [DURATION, {transform:'none'}]
  ]);

  window.DURATION = DURATION;
  window.STILL = STILL;
  window.seek = (ms) => {
    for (const animation of animations) animation.currentTime = Math.min(DURATION, Math.max(ms, 0));
  };
  window.seek(STILL);
})();
