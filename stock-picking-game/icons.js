// Each character occupies one cell of a 16 × 16 grid. The one-pixel
// silhouette is shared by the illustrated icons. Controls use currentColor.
window.icon = (() => {
  const colors = {
    k:'#201936', w:'#fffdf0', s:'#d4d4ec', n:'#85839f', d:'#46405e',
    y:'#ffcf34', h:'#fff691', o:'#f38720', t:'#ac4924',
    g:'#49ce70', l:'#a9f76a', e:'#108063', f:'#144f48',
    r:'#ff564c', a:'#bf2747', p:'#ff9abe', m:'#712e44',
    b:'#4595fa', i:'#87e7ff', u:'#454aba', v:'#a178fa', x:'#653dc2',
    R:'#ed1827', B:'#1463cc', U:'#172d70', C:'#08a7e6', G:'#00754a',
    A:'#ff9a00', Y:'#ffcc12', L:'#82c700', O:'#ff6517', D:'#15131a',
    T:'#b81925', W:'#ffffff', c:'currentColor'
  };
  const drawings = {
    chip: [
      '...s.s.s.s.s',
      '...n.n.n.n.n',
      '..ggggggggge',
      'sngleeeeeeegnn',
      '..gekdddddge',
      'sngdkssnnkegnn',
      '..gdkssnnkeg',
      'sngdknnddkegnn',
      '..gdkddnnkeg',
      'sngekkkkkkegnn',
      '..gelggeggle',
      'sneeeeeeeeefnn',
      '...n.n.n.n.n',
      '...s.s.s.s.s'
    ],
    rocket: [
      '..........rrr',
      '........wwrra',
      '.......wwwwaa',
      '......wwwwssn',
      '.....wwkkkssn',
      '..rrwwkibuks',
      '.rawswkbbuks',
      'raawssskkks',
      '...rnssssna',
      '..oarnnnaar',
      '.yhyaana.ar',
      '.hyo....ar',
      'yo'
    ],
    burger: [
      '....yyyyyy',
      '..yyhyyyyhyo',
      '.yhyyooyyyyyy',
      '.yyyyyhyyohyyo',
      'oyoyyyyyyyyyyo',
      'oooooooooooooo',
      'klllgkggglgglk',
      '.grgggrrrgggr',
      'yyyyyyyyyyyyyo',
      'tmmtyyymttttmm',
      'mttmmytmmmmmmm',
      '.yyyyyyyyyyyo',
      '.ooooooooooot'
    ],
    pill: [
      '........rrrr',
      '......rrprrra',
      '.....rpwrrrraa',
      '.....rwrrrraaa',
      '....rrrrrrraaa',
      '...wsrrrrraaa',
      '..wwwsrrraaa',
      '.wwwwwsraaa',
      'wwwwswssaa',
      'wwwswssnn',
      'wwswssnn',
      'swwssnn',
      '.sssnn',
      '..nn'
    ],
    bot: [
      '......yy',
      '......oo',
      '......n',
      '..ssssssssss',
      '.swwwwwwwwwsn',
      '.swkkkkkkkkwn',
      'vswkiikkiikwnv',
      'xswkiikkiikwnx',
      'xswkkkkkkkkwnx',
      '.swssddddsssn',
      '..nnnnnnnnnn',
      '.....dddd',
      '...ssvvvvsn',
      '..nsnvyyvxnn'
    ],
    oil: [
      '..nnnnnnnn',
      '.nsndddkddn',
      'nnnnnnnnnnnd',
      '.dsnddddddk',
      '.dsndddyddk',
      '.dsnddyyddk',
      'nnnndyyyydnd',
      '.dsndhyyodk',
      '.dsndyyoodk',
      '.dsnddooddk',
      'nnnnnnnnnnnd',
      '.dsnddddddk',
      '.dsnddddddk',
      'dnnnnnnnnndd'
    ],
    coffee: [
      '....s...s',
      '...s...s',
      '....s...s',
      '.wwwwwwwwww',
      'wtttmmtttms',
      'swwwwwwwwwnsss',
      'swrrwwrrwsn..n',
      'swrrrrrrwsn..n',
      'swwrrrrwwsn.sn',
      '.swwrrwwsnssn',
      '.swwwwwwsn',
      'i.ssssssn.bi',
      '.ibbbbbbbbi',
      '...uuuuuu'
    ],
    cloud: [
      '.....iiii',
      '....iwwwii',
      '...iwwiiiib',
      '...iwiiiiib',
      '.iiwiiiiiibbi',
      'iwwiiiiiiiibbi',
      'iwiiiiiiiibbbb',
      'iiiiiiiiibbbbu',
      'bibibbibbbbbbu',
      '.bbbbbbbbbuuu',
      '..uuuuuuuuu'
    ],
    banana: [
      '.........tto',
      '.........oyo',
      '..........yo',
      '.........yhy',
      '.........yhyo',
      '........yhhyo',
      '.......yhyyyo',
      '......yhyyyyo',
      '....yhyyyoyy',
      'tyhhyyyoyyyo',
      '.tyyoyyyyyo',
      '...oyyyyoo',
      '.....ooo'
    ],
    bolt: [
      '.....hyyyo',
      '....hyyyo',
      '....hyyy',
      '...hyyyo',
      '...hyyy',
      '..hyyyo',
      '.hyyyyyyyyo',
      '.yyyyyyyyo',
      'ooooyyyyo',
      '....yyyo',
      '...hyyo',
      '...yyo',
      '..yyo',
      '..yo'
    ],
    bank: [
      '......ww',
      '....wwsssw',
      '..wwssyysssw',
      '.wssssyysssss',
      'wwwwwwwwwwwwws',
      '.nnnnnnnnnnnn',
      '.ws.ws..ws.ws',
      '.wn.wn..wn.wn',
      '.wn.wn..wn.wn',
      '.wn.wn..wn.wn',
      '.ws.ws..ws.ws',
      '.nnnnnnnnnnnn',
      'wwwwwwwwwwwwws',
      'nnnnnnnnnnnnnd'
    ],
    game: [
      '..sss....sss',
      '.swwwsssswwss',
      '.wwkwwwwwwrws',
      'swkkkwwwwgwbwn',
      'swwkwwddwwywsn',
      'swwwwwwwwwwssn',
      'swwssnnnnsswsn',
      'swsn......nssn',
      'ssn........nsn',
      '.n..........n'
    ],
    chart: [
      '...........ggg',
      '............lg',
      '....ggg....g.g',
      '...g...g..g',
      '..g.....gg',
      '.g.........ill',
      'g..........ilg',
      '.......yyh.ilg',
      '.......yyo.ilg',
      '...ivv.yyo.ilg',
      '...ivx.yyo.ilg',
      'rr.ivx.yyo.ilg',
      'ra.ivx.ooo.gge',
      'nnnnnnnnnnnnnn'
    ],
    coin: [
      '....hhhhyy',
      '..hhyyyyyyyo',
      '.hyoooooooooy',
      '.hyoyytyyyyyo',
      'hyoytttttyyyoo',
      'hyoytyyyyyyyoo',
      'hyoytttttyyyoo',
      'yyoyyyyytyyyoo',
      'yyoytttttyyyoo',
      '.yoyytyyyyyoo',
      '.oyooooooooyo',
      '..oyyyyyyyoo',
      '....oooooo'
    ],
    trophy: [
      '...hhhhhhhh',
      '...yhyyyyyo',
      'yyyhyhyhyyoyyo',
      'h..yhyyyoyo..o',
      'y..yhyoyyyo..o',
      '.y.yhyyyyyo.o',
      '..oyhyyyyooo',
      '....yhyyoo',
      '.....oyyo',
      '......yo',
      '......yo',
      '....yyyyoo',
      '...dddddddd',
      '..dddhyyyyddd'
    ],
    sleep: [
      '..........iiii',
      '............b',
      '...........b',
      '..........bbbb',
      '.....iiiii',
      '........b',
      '.......b',
      '......b',
      '.....bbbbb',
      'iiiiii',
      '...bb',
      '..bb',
      '.bb',
      'bbbbbb'
    ],
    computer: [
      '.wwwwwwwwwwws',
      '.wdddddddddns',
      '.wdxvvvvvvxns',
      '.wdviivvvvxns',
      '.wdvivvvvvxns',
      '.wdvvvvvvxxns',
      '.wdxxxxxxxuns',
      '.wnnnnnnnnnns',
      '.wsssssssgssn',
      '.nnnnnnnnnnnn',
      '...nnnnnnnn',
      'wwwwwwwwwwwwws',
      'wsnnsssskkkkss',
      'nnnnnnnnnnnnnn'
    ],
    speaker: ['......c','.....cc...c','....ccc....c','...cccc..c..c','ccccccc...c.c','ccccccc...c.c','ccccccc...c.c','ccccccc...c.c','...cccc..c..c','....ccc....c','.....cc...c','......c'],
    mute: ['......c','.....cc','....ccc','...cccc..c...c','ccccccc...c.c','ccccccc....c','ccccccc...c.c','ccccccc..c...c','...cccc','....ccc','.....cc','......c'],
    reset: ['.....ccccc','...cccccccc','c.ccc....ccc','cccc......ccc','ccc........cc','cccccc','cccccc','...........cc','cc.........cc','.cc.......cc','.ccc.....ccc','..ccccccccc','....ccccc'],
    help: ['..ccccc','.ccccccc','ccc...ccc','cc.....cc','......ccc','.....ccc','....ccc','...ccc','...cc','','...cc','...cc'],
    close: ['cc.......cc','ccc.....ccc','.ccc...ccc','..ccc.ccc','...ccccc','....ccc','...ccccc','..ccc.ccc','.ccc...ccc','ccc.....ccc','cc.......cc'],
    share: ['ccccccccc','ccccccccc','cc.....cc','cc..ccccccccc','cc..ccccccccc','cc..cc.....cc','cc..cc.....cc','cc..cc.....cc','cc..cc.....cc','cc..cc.....cc','ccc.cc.....cc','....cc.....cc','....ccccccccc','....ccccccccc'],
    next: ['......cc','.......cc','........cc','.........cc','..........cc','ccccccccccccc','ccccccccccccc','..........cc','.........cc','........cc','.......cc','......cc']
  };
  // Center a small mark on a solid tile. A dot lets the tile show through.
  function tile(color, rows) {
    const width = Math.max(...rows.map(row => row.length));
    const top = Math.floor((14 - rows.length) / 2);
    const left = color.repeat(Math.floor((14 - width) / 2));
    return Array.from({length:14}, (_, y) =>
      (left + (rows[y - top] || '')).replaceAll('.', color).padEnd(14, color));
  }
  function tint(rows, palette) {
    return rows.map(row => [...row].map(c => palette[c] || c).join(''));
  }
  Object.assign(drawings, {
    AMZN: tile('D', [
      '....WWWW','...WW..WW','.......WW','....WWWWW','...WW..WW','...WW..WW','....WWW.WW',
      '','A........AAA','.AA.......AA','...AAAAAAA.A'
    ]),
    NFLX: tile('D', [
      'RRR..TTT','TRR..TTT','TRRR.TTT','TTRR.TTT','TTTRRRTT','TTTRRRTT',
      'TTT.RRRT','TTT.RRRT','TTT..RRT','TTT..RRR','.T....TT'
    ]),
    DIS: [
      '......Byy','......B','......v','.....uBu','.....www','..b..wbw..b',
      '.uBu.wsw.uBu','.wwwuuuuuwww','bwBwwwwwwwBwb','uwssswwssswuu',
      'wwwwwwwwwwwww','wswwwuuuwwwsw','wwswwwkwwwsww','BBBBBkkkBBBBB'
    ],
    NKE: tile('D', [
      '..W........W','.W.......WW','.W.....WWW','WW...WWW','WWWWWWW','WWWWW','.WW'
    ]),
    SBUX: [
      '.dddddddddd','nnnnnnnnnnnd','dddddddddddd','.wwwwwwwwss','.wwGGGGGGss',
      '.wGGwGGwGGs','.wGwGwwGwGs','.wGGwwwwGGs','..wGwGGwGs','..wwGGGGss',
      '..wwwwwwss','..wwwwwwss','..wwwwwwss','..nnnnnnnn'
    ],
    AAPL: tile('W', [
      '......DD','.....DD','.....D','.DDD..DDD','DDDDDDDDDD','DDDDDDDDD',
      'DDDDDDDD','DDDDDDDD','DDDDDDDDD','.DDDDDDDDD','.DDDDDDDD','..DD..DD'
    ]),
    MSFT: tile('W', [
      ...Array(5).fill('OOOOO..LLLLL'),'','',...Array(5).fill('CCCCC..YYYYY')
    ]),
    GOOGL: tile('W', [
      '...RRRRRR','..RRRRRRRR','.RRR....RR','YYR','YYY','YYY...BBBBBB',
      'YYY...BBBBBB','GGG......BBB','.GGG....BBB','..GGGGGGGBB','...GGGGGBB','....GGGG'
    ]),
    NVDA: tile('L', [
      '......WWWWWW','...DDDWWWWWW','.DD...DD.WWW','DD..DD..D.WW','D..D..D..D.W',
      'DD.D.DD.D.WW','.DD.DD.D.WWW','...DDD..WWWW','......WWWWWW'
    ]),
    TSLA: tile('R', [
      '..WWWWWWWW','.W........W','W.WWW..WWW.W','..WWWWWWWW','....WWWW','....WWWW',
      '.....WW','.....WW','.....WW','.....WW','.....WW'
    ]),
    META: tile('W', [
      '..BB....bb','.BBBB..bbbb','.B..BBbb..b','BB..bBB...bb','BB.bbbBB..bb',
      'BB.bb..BB.bb','Bbbb....BBbb','.bb......bb'
    ]),
    MCD: tile('R', [
      '..YY....YY','.YYYY..YYYY','.Y..Y..Y..Y','YY..YYYY..YY','YY..YYYY..YY',
      'YY...YY...YY','YY...YY...YY','YY...YY...YY','YY........YY','YY........YY'
    ]),
    KO: [
      '.ssssssssss','nnnnnnnnnnnn','.rRRRRRRRRT','.rRRRRRRRRT','.rRRRRRRRRT',
      '.rRRRRRWWWT','.rRRRWWRRRT','.rWWWRRRRRT','.WrRRRRWWWT',
      '.rRWWWWRRRT','.rRRRRRRRRT','.rRRRRRRRRT','.rRRRRRRRRT','..nnnnnnnn'
    ],
    PEP: [
      '....RRRRRR','..RRRRRRRRRR','.RRRRRRRRRRRW','.RRRRRRRRRRWW','RRRRRRRRRRWWWB',
      'RRRRRRRRRWWWWB','RRRRRRRWWWWWBB','RRRRRWWWWWWBBB','WWWWWWWWWBBBBB','WWWWWWWBBBBBBB',
      '.WWBBBBBBBBBB','.BBBBBBBBBBBB','..BBBBBBBBBB','....BBBBBB'
    ],
    WMT: tile('B', [
      '.....YY','.....YY','.....YY','.YY......YY','..YY....YY','','','..YY....YY',
      '.YY......YY','.....YY','.....YY','.....YY'
    ]),
    COST: [
      'RRR...WWWW','..R.WWWsWWsyy','..n.WsWsWWsyo','..RRRRRRRRRRRR','..nWsWsWsWsWwn',
      '...BBBBBBBBBBB','...nsWsWsWswn','...BBBBBBBBBB','....n','....nnnnnnnnn',
      '.....dd....dd','.....dd....dd'
    ],
    TGT: [
      '....RRRRRR','..RRRRRRRRRR','.RRRWWWWWWRRR','.RRWWWWWWWWRR','RRWWWWRRWWWWRR',
      'RRWWWRRRRWWWRR','RRWWRRRRRRWWRR','RRWWRRRRRRWWRR','RRWWWRRRRWWWRR','RRWWWWRRWWWWRR',
      '.RRWWWWWWWWRR','.RRRWWWWWWRRR','..RRRRRRRRRR','....RRRRRR'
    ],
    INTC: tint(drawings.chip, {g:'B',l:'C',e:'U',f:'U',s:'i',n:'b'}),
    AMD: tile('D', [
      '..WWWWWWWW','...WWWWWWW','....WWWWWW','.....WWWWW','...W..WWWW','..WW...WWW',
      '.WWW....WW','WWWW.....W','WWWWWW','WWWWW'
    ]),
    IBM: tile('W', [
      'BBB.BBB..B...B','.B..B..B.BB.BB','.B..B..B.B.B.B','.B..BBB..B.B.B',
      '.B..B..B.B...B','.B..B..B.B...B','BBB.BBB..B...B'
    ]),
    BA: [
      '...........ww','..........wsn','.....w...wis','.....ww.wws','.....wwwws',
      '....swwws','...wwwws','..wwwwwwssssss','..wwwssssssss','Bwws','Bws','BBss','B'
    ],
    XOM: tint(drawings.oil, {d:'R',n:'T',s:'r',h:'W',y:'W',o:'s'}),
    JPM: tile('W', [
      '...BBBBBB','...BBBBBBB','...BBBBBBBB','BB.......BBB','BBB......BBB',
      'BBB......BBB','BBB......BBB','BBB......BBB','BBB.......BB','.BBBBBBBB',
      '..BBBBBBB','...BBBBBB'
    ]),
    V: tile('U', [
      'YYYYY','..WW....WWW','..WW....WW','..WWW..WWW','...WW..WW',
      '...WW.WWW','...WWWWW','....WWW','....WWW'
    ]),
    MA: tile('D', [
      '..RR....YY','.RRRROOYYYY','RRRRROOYYYYY','RRRROOOOYYYY','RRRROOOOYYYY',
      'RRRRROOYYYYY','.RRRROOYYYY','..RR....YY'
    ]),
    PYPL: tile('W', [
      '..UUUUUU','..UUUUUUU','..UUUUUUU','.UUUUUUUUC','.UUUUUUUCC','.UUUUUUCCC',
      '.UUUCCCCC','UUUCCCCC','UUUCC','UUCCC','..CCC'
    ]),
    ADBE: tile('R', [
      '....WWWW','....WWWW','...WWWWWW','...WW.WWW','...WW.WWW','..WW...WWW',
      '..WW...WWW','.WWW.WWWWWW','.WW...WWWWW','WWW....WWWWW'
    ]),
    CRM: tint(drawings.cloud, {i:'C',b:'C',u:'B',w:'i'}),
    PFE: tint(drawings.pill, {r:'B',a:'U',p:'C'}),
    JNJ: tile('W', [
      '..RRR....RRR','...RR.....RR','...RR.....RR','...RR.....RR',
      '...RR.....RR','R..RR..R..RR','RR.RR..RR.RR','.RRR....RRR'
    ]),
    HD: tile('O', [
      'WW..WW.WWWW','WW..WW.WW.WW','WW..WW.WW.WW','WWWWWW.WW.WW','WWWWWW.WW.WW',
      'WW..WW.WW.WW','WW..WW.WW.WW','WW..WW.WWWW'
    ]),
    UBER: tile('D', [
      'WW......WW','WW......WW','WW......WW','WW......WW','WW......WW',
      'WW......WW','WW......WW','WW......WW','.WW....WW','..WWWWWW'
    ])
  });
  const cache = new Map();
  function build(rows) {
    const x0 = Math.floor((16 - Math.max(...rows.map(r => r.length))) / 2);
    const y0 = Math.floor((16 - rows.length) / 2);
    const cells = Array.from({length:16}, () => Array(16).fill('.'));
    rows.forEach((row,y) => [...row].forEach((c,x) => {
      if (c === '.') return;
      const X = x + x0, Y = y + y0;
      cells[Y][X] = c;
      if (c !== 'c') for (const [a,b] of [[X-1,Y],[X+1,Y],[X,Y-1],[X,Y+1]]) {
        if (cells[b][a] === '.') cells[b][a] = 'k';
      }
    }));
    const paths = {};
    cells.forEach((row,y) => {
      for (const run of row.join('').matchAll(/([^.])\1*/g)) {
        const [strip,c] = run;
        paths[c] = (paths[c] || '') + `M${run.index} ${y}h${strip.length}v1h-${strip.length}Z`;
      }
    });
    return Object.entries(paths).map(([c,d]) => `<path fill="${colors[c]}" d="${d}"/>`).join('');
  }
  return function icon(name, size = 24) {
    if (!Object.hasOwn(drawings,name)) return '';
    if (!cache.has(name)) cache.set(name, build(drawings[name]));
    return `<svg aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">${cache.get(name)}</svg>`;
  };
})();
