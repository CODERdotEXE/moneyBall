import React, { useState, useEffect, useMemo, useRef } from "react";

// ============ PLAYER DATA ============
const PLAYERS_RAW = [[1,'Jan Oblak','GK','Atletico Madrid',88,22],[2,'Ter Stegen','GK','Barcelona',88,24],[3,'Allison','GK','Liverpool',89,24],[4,'Kevin Trapp','GK','Juventus',86,20],[5,'Ederson','GK','Manchester City',89,22],[6,'Thibaut Courtois','GK','Real Madrid',90,26],[7,'Aaron Ramsdale','GK','Southampton',82,20],[8,'Manuel Neuer','GK','Bayern munich',89,22],[9,'Nick Pope','GK','Newcastle United',83,16],[10,'Wojciech Szczeny','GK','Juventus',86,20],[11,'Gianluigi Donnarumma','GK','PSG',88,22],[12,'Jordan Pickford','GK','Everton',82,18],[13,'Kepa Arrizabalaga','GK','Chelsea',81,16],[14,'Emiliano Martinez','GK','Aston villa',85,20],[15,'Mike Maignan','GK','AC Milan',87,22],[16,'Yan Sommer','GK','Bayern munich',85,20],[17,'Unai Simon','GK','Athletic Bilbao',83,20],[18,'Virgil van Dijk','DEF','Liverpool',89,30],[19,'Joshua Kimmich','DEF','Bayern munich',89,29],[20,'Marquinhos','DEF','PSG',88,28],[21,'Cancelo','DEF','Manchester City',87,26],[22,'Ruben Dias','DEF','Manchester City',88,30],[23,'Upamecano','DEF','Bayern munich',83,25],[24,'Antonio Rudiger','DEF','Real Madrid',87,25],[25,'Andy Robertson','DEF','Liverpool',87,26],[26,'Trent Alexander-Arnold','DEF','Liverpool',87,26],[27,'Thiago Silva','DEF','Chelsea',86,25],[28,'Milan Škriniar','DEF','PSG',86,27],[29,'David Alaba','DEF','Real Madrid',86,25],[30,'Ronald Araujo','DEF','Barcelona',83,24],[31,'Niklas Süle','DEF','Dortmund',85,20],[32,'Marcos Acuna','DEF','Sevilla FC',85,16],[33,'Theo Hernandez','DEF','AC Milan',85,18],[34,'De Ligt','DEF','Bayern munich',85,24],[35,'Kyle Walker','DEF','Manchester City',85,20],[36,'Kieran Trippier','DEF','Newcastle United',84,21],[37,'Raphaël Varane','DEF','Manchester United',85,22],[38,'Carvajal','DEF','Real Madrid',84,26],[39,'Lucas Hernández','DEF','PSG',84,22],[40,'Mats Hummels','DEF','Dortmund',84,21],[41,'Eder Militao','DEF','Real Madrid',84,26],[42,'Joules Kounde','DEF','Barcelona',84,24],[43,'Alphonso Davies','DEF','Bayern munich',84,22],[44,'Hakimi','DEF','PSG',84,20],[45,'Alessandro Bastoni','DEF','Inter Milan',84,20],[46,'Reece James','DEF','Chelsea',84,20],[47,'Ferland Mendy','DEF','Real Madrid',83,25],[48,'Jesús Navas','DEF','Sevilla FC',81,22],[49,'Ricardo Pereira','DEF','Leicester City',83,22],[50,'John Stones','DEF','Manchester City',83,22],[51,'Grimaldo','DEF','SL Benfica',82,24],[52,'Noussair Mazraoui','DEF','Bayern munich',82,19],[53,'Ben Chilwell','DEF','Chelsea',82,17],[54,'Denzel Dumfries','DEF','Inter Milan',82,15],[55,'Josko Gvardiol','DEF','Manchester City',82,22],[56,'Manuel Akanji','DEF','Manchester City',82,23],[57,'Harry Maguire','DEF','Manchester United',80,18],[58,'William Saliba','DEF','Arsenal',82,19],[59,'Christensen','DEF','Barcelona',82,19],[60,'Reguilón','DEF','Spurs',80,18],[61,'Cucurella','DEF','Chelsea',81,15],[62,'Ben white','DEF','Arsenal',80,18],[63,'Nathan Ake','DEF','Manchester City',80,18],[64,'Gabriel','DEF','Arsenal',84,23],[65,'Alexis Mac Allister','MID','Liverpool',78,20],[66,'Kevin De Bruyne','MID','Manchester City',91,40],[67,'Bruno Guimaraes','MID','New Castle United',83,22],[68,'Luka Modric','MID','Real Madrid',88,37],[69,'Toni Kroos','MID','Real Madrid',88,34],[70,'Phil Foden','FWD','Manchester City',85,25],[71,'Bernardo Silva','MID','Manchester City',88,35],[72,'Thomas Muller','MID','Bayern Munich',85,26],[73,'Frenkie de Jong','MID','Barcelona',87,33],[74,'Rodri','MID','Manchester City',83,37],[75,'James Maddison','MID','Leicester City',84,18],[76,'Bruno Fernandes','MID','Manchester United',86,34],[77,'Ilkay Gundogan','MID','Barcelona',85,27],[78,'Jude Bellingham','MID','Real Madrid',86,30],[79,'Mason Mount','MID','Manchester United',83,18],[80,'Kai Havertz','MID','Arsenal',83,20],[81,'Fedrico Valverde','MID','Real Madrid',86,30],[82,'Mateo Kovacic','MID','Manchester City',83,20],[83,'Declan Rice','MID','Arsenal',84,27],[84,'Camavinga','MID','Real Madrid',80,20],[85,'Casemiro','MID','Manchester United',89,35],[86,'Fabinho','MID','Al-Ittihad',86,22],[87,'Leon Goretzka','MID','Bayern Munich',87,25],[88,'Nicolò Barella','MID','Inter Milan',86,25],[89,'Bentancur','MID','Spurs',82,14],[90,'Marco Reus','MID','Dortmund',85,25],[91,'Jorginho','MID','Arsenal',85,20],[92,'Pedri','MID','Barcelona',85,28],[93,'Enzo Fernandez','MID','Chelsea',81,15],[94,'Youri Tielemans','MID','Aston Villa',84,12],[95,'Marcos Llorente','MID','Atletico de Madrid',84,19],[96,'Thomas Partey','MID','Arsenal',84,23],[97,'Sandro Tonali','MID','Newcastle United',84,27],[98,'Milinkovic Savic','MID','Al-Nasar',86,32],[99,'Hakan Calhanoglu','MID','Inter Milan',84,23],[100,'Marcel Sabitzer','MID','Dortmund',81,18],[101,'Martin Odegard','MID','Arsenal',85,33],[102,'Thomas Lemar','MID','Atletico Madrid',83,18],[103,'Koke','MID','Atletico Madrid',82,18],[104,'Piotr Zielinski','MID','Napoli',83,17],[105,'Fabian Ruiz','MID','PSG',83,17],[106,'Pierre-Emile Hojbjerg','MID','Spurs',84,21],[107,'Aurélien Tchouaméni','MID','Real Madrid',83,24],[108,'Florian Writz','MID','Bayern Leverkusen',85,28],[109,'Thiago Alcantara','MID','Liverpool',86,20],[110,'Rafael Leao','FWD','AC Milan',84,24],[111,'Jadon Sancho','FWD','Manchester United',83,20],[112,'Chisea','FWD','Juventus',84,16],[113,'Kylian Mbappe','FWD','PSG',91,42],[114,'Robert Lewandowski','FWD','Barcelona',91,35],[115,'Mohamed Salah','FWD','Liverpool',89,40],[116,'Harry Kane','FWD','Spurs',89,40],[117,'Cody Gakpo','FWD','Liverpool',83,23],[118,'Heun-min Son','FWD','Spurs',88,30],[119,'Erling Haaland','FWD','Manchester City',89,42],[120,'Paulo Dybala','FWD','Roma',86,25],[121,'Raheem Sterling','FWD','Chelsea',85,20],[122,'Romelu Lukaku','FWD','Chelsea',85,20],[123,'Vinicius Junior','FWD','Real Madrid',86,38],[124,'Diogo Jota','FWD','Liverpool',85,18],[125,'Marcus Rashford','FWD','dybala',84,18],[126,'Angel Di Maria','FWD','Benfica',83,20],[127,'Joao Felix','FWD','Barcelona',83,18],[128,'Dusan Vlahovic','FWD','Juventus',84,15],[129,'Jack Grealish','FWD','Manchester City',84,25],[130,'Leroy Sane','FWD','Bayern munich',84,24],[131,'Antoine Griezmann','FWD','Atletico Madrid',85,35],[132,'Ciro Immobile','FWD','Lazio',86,25],[133,'Neymar','FWD','PSG',89,35],[134,'Sadio Mane','FWD','Al-Nasar',89,34],[135,'Antony','FWD','Manchester United',82,18],[136,'Darwin Nunez','FWD','Liverpool',82,20],[137,'Memphis Depay','FWD','Atletico Madrid',85,24],[138,'Luis Díaz','FWD','Liverpool',84,18],[139,'Lionel Messi','FWD','PSG',91,45],[140,'Raphinha','FWD','Barcelona',83,18],[141,'Musiala','FWD','Bayern Munich',83,30],[142,'Ousmane Dembele','FWD','Barcelona',84,27],[143,'Lautaro Martinez','FWD','Inter Milan',86,25],[144,'Karim Benzema','FWD','Al-Ittihad',91,40],[145,'Cristiano Ronaldo','FWD','Al-Nassar',88,38],[146,'Julian Alvarez','FWD','Manchester City',79,25],[147,'Bukayo Saka','FWD','Arsenal',84,25],[148,'Rodrygo','FWD','Real Madrid',81,27],[149,'Khvicha Kvaratskhelia','FWD','Napoli',79,25],[150,'Ramsdale','GK','Arsenal',84,23],[151,'Eriksen','MID','Manchester United',83,22],[152,'Dalot','DEF','Manchester United',80,18],[153,'Laporte','DEF','Manchester City',86,23],[154,'Kulusevski','FWD','Spurs',81,18],[155,'Maddison','MID','Spurs',84,23],[156,'Cristian Romero','DEF','Spurs',83,20],[157,'Porro','DEF','Spurs',81,18],[158,'Lo Celso','MID','Spurs',81,18],[159,'Llories','GK','Spurs',85,27],[160,'Verratti','MID','PSG',87,38],[161,'Asensio','FWD','PSG',83,23],[162,'Ugarte','MID','PSG',81,18],[163,'Coman','FWD','Bayern Munich',85,30],[164,'Kim Min Jae','DEF','Bayern Munich',79,23],[165,'Pavard','DEF','Bayern Munich',81,23],[166,'Grimaldo','DEF','Bayer Leverkusen',83,23],[167,'Frimpong','DEF','Bayer Leverkusen',81,23],[168,'Xhaka','MID','Bayer Leverkusen',82,20],[169,'Tah','DEF','Bayer Leverkusen',81,18],[170,'Kobel','GK','Dortmund',85,35],[171,'De Paul','MID','Atletico Madrid',84,23],[172,'Gimenez','DEF','Atletico Madrid',83,23],[173,'Carrasco','MID','Atletico Madrid',84,23],[174,'Morata','FWD','Atletico Madrid',82,23],[175,'Gavi','MID','Barcelona',80,23],[176,'Ferran Torres','FWD','Barcelona',82,20],[177,'Nacho','DEF','Real Madrid',82,23],[178,'Joselu','FWD','Real Madrid',81,20]];
const PLAYERS = PLAYERS_RAW.map(([n, name, pos, club, rating, base]) => ({
  n, name, pos, club, rating, base,
}));

// ============ CONFIG ============
const BASE_PURSE = 800;
const MAX_SQUAD = 15;
const MIN_SQUAD = 11;
const POS_COLORS = {
  GK: "#ffb347",
  DEF: "#5ac8fa",
  MID: "#c8a2ff",
  FWD: "#ff6b6b",
};
const POS_LABEL = { GK: "GOALIE", DEF: "DEFENDER", MID: "MIDFIELD", FWD: "FORWARD" };
const POS_MIN = { GK: 1, DEF: 3, MID: 2, FWD: 2 }; // min 11 total
const POS_MAX = { GK: 2, DEF: 5, MID: 4, FWD: 4 };

const STORAGE_KEY = "auction-player-v2";
const storage = {
  async get(key) {
    if (typeof window === "undefined") return { value: null };

    try {
      return { value: window.localStorage.getItem(key) };
    } catch {
      return { value: null };
    }
  },
  async set(key, value) {
    if (typeof window === "undefined") return;

    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage quota and privacy-mode errors.
    }
  },
};

// ============ INITIAL STATE ============
const makeInitialState = () => ({
  currentIdx: 0,
  myTeam: {
    name: "MY TEAM",
    bonusSteps: 0,
    roster: [], // {playerN, price}
  },
  playerStatus: {}, // {[playerN]: 'mine' | 'taken' | 'skipped'}
  history: [], // for undo
});

// ============ RECOMMENDATION ENGINE ============
function recommend(player, myStats, lookAhead) {
  if (!player) return null;

  const pos = player.pos;
  const posCount = myStats.counts[pos] || 0;
  const posMin = POS_MIN[pos];
  const posMax = POS_MAX[pos];

  // Hard pass: position full
  if (posCount >= posMax) {
    return {
      verdict: "PASS",
      color: "#ff4f6b",
      tier: 0,
      maxBid: 0,
      reasons: [`Already at max ${posMax} ${POS_LABEL[pos]}s`],
    };
  }

  // Hard pass: squad full
  if (myStats.slotsUsed >= MAX_SQUAD) {
    return {
      verdict: "PASS",
      color: "#ff4f6b",
      tier: 0,
      maxBid: 0,
      reasons: ["Squad is full (15/15)"],
    };
  }

  // How many better-or-equal players remain at this position in the queue?
  const betterRemaining = lookAhead.filter(
    (p) => p.pos === pos && p.rating >= player.rating
  ).length;
  const samePosRemaining = lookAhead.filter((p) => p.pos === pos).length;

  // Position urgency: must I still hit the minimum?
  const posNeed = Math.max(0, posMin - posCount); // how many more I MUST get
  const mustFillThisPos = posNeed > 0;

  // Budget math — how much can I safely spend now?
  // Reserve for remaining mandatory slots (excluding this one if I buy)
  const mandatorySlotsRemaining = Math.max(0, MIN_SQUAD - myStats.slotsUsed - 1);
  // Reserve ~10 per remaining cheap slot
  const reservePerSlot = 10;
  const safeMax = Math.max(0, myStats.remaining - mandatorySlotsRemaining * reservePerSlot);

  // Fair value multiplier based on rating tier
  let fairMult;
  if (player.rating >= 89) fairMult = 1.9;      // elite
  else if (player.rating >= 86) fairMult = 1.5; // great
  else if (player.rating >= 83) fairMult = 1.25;// good
  else fairMult = 1.1;                          // solid

  let fairValue = Math.round(player.base * fairMult);

  // Boost for scarcity at the position
  if (samePosRemaining <= posNeed + 1) fairValue = Math.round(fairValue * 1.25);
  if (betterRemaining === 0 && posNeed > 0) fairValue = Math.round(fairValue * 1.2);

  const maxBid = Math.min(fairValue, safeMax);

  const reasons = [];
  let tier; // 3=grab, 2=bid, 1=maybe, 0=pass
  let verdict;
  let color;

  if (mustFillThisPos && betterRemaining === 0) {
    tier = 3;
    verdict = "GRAB";
    color = "#a3ff4f";
    reasons.push(`MUST fill ${pos} (need ${posNeed} more)`);
    reasons.push(`No better ${pos} left in queue`);
  } else if (mustFillThisPos && betterRemaining <= 1) {
    tier = 3;
    verdict = "GRAB";
    color = "#a3ff4f";
    reasons.push(`Must fill ${pos} (need ${posNeed} more)`);
    reasons.push(`Only ${betterRemaining} better ${pos} left`);
  } else if (player.rating >= 88 && myStats.starPlayers < 3) {
    tier = 2;
    verdict = "BID";
    color = "#a3ff4f";
    reasons.push(`Elite tier (${player.rating}) — star pick`);
    if (betterRemaining === 0) reasons.push("Best-in-queue at this rating");
  } else if (mustFillThisPos) {
    tier = 2;
    verdict = "BID";
    color = "#a3ff4f";
    reasons.push(`Need ${posNeed} more ${POS_LABEL[pos]}(s)`);
    reasons.push(`${betterRemaining} better ${pos} still coming`);
  } else if (posCount < posMax && player.rating >= 84 && betterRemaining <= 2) {
    tier = 2;
    verdict = "BID";
    color = "#a3ff4f";
    reasons.push(`Strong option, only ${betterRemaining} better ${pos} ahead`);
  } else if (posCount < posMax && player.rating >= 82) {
    tier = 1;
    verdict = "MAYBE";
    color = "#ffb347";
    reasons.push(`Decent depth option`);
    reasons.push(`${betterRemaining} better ${pos} still in queue`);
  } else {
    tier = 1;
    verdict = "MAYBE";
    color = "#ffb347";
    reasons.push(`Only if very cheap`);
    if (betterRemaining > 3) reasons.push(`${betterRemaining} better ${pos} still coming`);
  }

  // Safety override — if safeMax is very low, downgrade
  if (safeMax < player.base) {
    tier = 0;
    verdict = "PASS";
    color = "#ff4f6b";
    reasons.unshift(`Can't afford base price (${player.base}) safely`);
  } else if (safeMax < fairValue * 0.7 && tier < 3) {
    if (tier === 2) { tier = 1; verdict = "MAYBE"; color = "#ffb347"; }
    reasons.push(`Budget tight — cap at ${safeMax}`);
  }

  return {
    verdict,
    color,
    tier,
    maxBid: Math.max(player.base, maxBid),
    fairValue,
    safeMax,
    betterRemaining,
    samePosRemaining,
    reasons,
  };
}

// ============ MAIN ============
export default function PlayerDashboard() {
  const [state, setState] = useState(makeInitialState);
  const [loaded, setLoaded] = useState(false);
  const [priceInput, setPriceInput] = useState("");
  const [search, setSearch] = useState("");
  const [showQueue, setShowQueue] = useState(false);
  const priceRef = useRef(null);

  // Load from storage
  useEffect(() => {
    (async () => {
      try {
        const r = await storage.get(STORAGE_KEY);
        if (r && r.value) setState(JSON.parse(r.value));
      } catch (e) {}
      setLoaded(true);
    })();
  }, []);

  // Save
  useEffect(() => {
    if (!loaded) return;
    const t = setTimeout(() => {
      storage.set(STORAGE_KEY, JSON.stringify(state)).catch(() => {});
    }, 200);
    return () => clearTimeout(t);
  }, [state, loaded]);

  const playerByN = useMemo(() => {
    const m = {};
    PLAYERS.forEach((p) => (m[p.n] = p));
    return m;
  }, []);

  // My team stats
  const myStats = useMemo(() => {
    const t = state.myTeam;
    const purse = Math.round(BASE_PURSE * Math.pow(1.05, t.bonusSteps));
    const spent = t.roster.reduce((s, r) => s + r.price, 0);
    const remaining = purse - spent;
    const roster = t.roster.map((r) => ({ ...playerByN[r.playerN], price: r.price }));
    const counts = { GK: 0, DEF: 0, MID: 0, FWD: 0 };
    roster.forEach((p) => (counts[p.pos]++));
    const slotsUsed = roster.length;
    const slotsLeft = MAX_SQUAD - slotsUsed;
    const minSlotsLeft = Math.max(0, MIN_SQUAD - slotsUsed);
    const totalRating = roster.reduce((s, p) => s + p.rating, 0);
    const avgRating = roster.length ? totalRating / roster.length : 0;
    const strengthScore = roster.reduce((s, p) => s + (p.rating - 70), 0);
    const starPlayers = roster.filter((p) => p.rating >= 86).length;

    const needs = {};
    Object.keys(POS_MIN).forEach((k) => {
      needs[k] = {
        have: counts[k],
        min: POS_MIN[k],
        max: POS_MAX[k],
        mustGet: Math.max(0, POS_MIN[k] - counts[k]),
        canStillTake: POS_MAX[k] - counts[k],
      };
    });

    return {
      purse, spent, remaining, roster, counts,
      slotsUsed, slotsLeft, minSlotsLeft,
      totalRating, avgRating, strengthScore, starPlayers, needs,
    };
  }, [state.myTeam, playerByN]);

  const currentPlayer = PLAYERS[state.currentIdx] || null;

  // Look-ahead: players still coming AND not yet marked
  const lookAhead = useMemo(() => {
    return PLAYERS.slice(state.currentIdx + 1).filter(
      (p) => !state.playerStatus[p.n]
    );
  }, [state.currentIdx, state.playerStatus]);

  // Scarcity summary by position (remaining in queue)
  const scarcity = useMemo(() => {
    const s = { GK: [], DEF: [], MID: [], FWD: [] };
    lookAhead.forEach((p) => s[p.pos].push(p));
    Object.keys(s).forEach((k) => s[k].sort((a, b) => b.rating - a.rating));
    return s;
  }, [lookAhead]);

  // Recommendation for current player
  const rec = useMemo(() => {
    if (!currentPlayer) return null;
    return recommend(currentPlayer, myStats, lookAhead);
  }, [currentPlayer, myStats, lookAhead]);

  // ============ ACTIONS ============
  const buyIt = (price) => {
    if (!currentPlayer) return;
    const p = parseInt(price, 10);
    if (isNaN(p) || p < 0) { alert("Enter a valid price"); return; }
    if (myStats.slotsUsed >= MAX_SQUAD) { alert("Squad full"); return; }
    if (p > myStats.remaining) {
      if (!confirm(`Price ${p} exceeds your remaining ${myStats.remaining}. Proceed?`)) return;
    }
    if (myStats.counts[currentPlayer.pos] >= POS_MAX[currentPlayer.pos]) {
      if (!confirm(`Already have max ${POS_MAX[currentPlayer.pos]} ${POS_LABEL[currentPlayer.pos]}s. Proceed?`)) return;
    }
    setState((s) => ({
      ...s,
      myTeam: {
        ...s.myTeam,
        roster: [...s.myTeam.roster, { playerN: currentPlayer.n, price: p }],
      },
      playerStatus: { ...s.playerStatus, [currentPlayer.n]: "mine" },
      currentIdx: s.currentIdx + 1,
      history: [...s.history, { type: "buy", playerN: currentPlayer.n, price: p, fromIdx: s.currentIdx }].slice(-100),
    }));
    setPriceInput("");
    priceRef.current?.focus();
  };

  const markTaken = () => {
    if (!currentPlayer) return;
    setState((s) => ({
      ...s,
      playerStatus: { ...s.playerStatus, [currentPlayer.n]: "taken" },
      currentIdx: s.currentIdx + 1,
      history: [...s.history, { type: "taken", playerN: currentPlayer.n, fromIdx: s.currentIdx }].slice(-100),
    }));
    setPriceInput("");
  };

  const markUnsold = () => {
    if (!currentPlayer) return;
    setState((s) => ({
      ...s,
      playerStatus: { ...s.playerStatus, [currentPlayer.n]: "skipped" },
      currentIdx: s.currentIdx + 1,
      history: [...s.history, { type: "skipped", playerN: currentPlayer.n, fromIdx: s.currentIdx }].slice(-100),
    }));
    setPriceInput("");
  };

  const undo = () => {
    const last = state.history[state.history.length - 1];
    if (!last) return;
    setState((s) => {
      const hist = s.history.slice(0, -1);
      const ps = { ...s.playerStatus };
      delete ps[last.playerN];
      if (last.type === "buy") {
        return {
          ...s,
          myTeam: {
            ...s.myTeam,
            roster: s.myTeam.roster.filter((r) => r.playerN !== last.playerN),
          },
          playerStatus: ps,
          currentIdx: last.fromIdx,
          history: hist,
        };
      }
      if (last.type === "taken" || last.type === "skipped") {
        return { ...s, playerStatus: ps, currentIdx: last.fromIdx, history: hist };
      }
      if (last.type === "bonus") {
        return {
          ...s,
          myTeam: { ...s.myTeam, bonusSteps: s.myTeam.bonusSteps - 1 },
          history: hist,
        };
      }
      if (last.type === "drop") {
        return {
          ...s,
          myTeam: {
            ...s.myTeam,
            roster: [...s.myTeam.roster, { playerN: last.playerN, price: last.price }],
          },
          playerStatus: { ...s.playerStatus, [last.playerN]: "mine" },
          history: hist,
        };
      }
      return s;
    });
  };

  const addBonus = () => {
    setState((s) => ({
      ...s,
      myTeam: { ...s.myTeam, bonusSteps: s.myTeam.bonusSteps + 1 },
      history: [...s.history, { type: "bonus" }].slice(-100),
    }));
  };

  const renameTeam = (name) => {
    setState((s) => ({ ...s, myTeam: { ...s.myTeam, name } }));
  };

  const dropFromRoster = (playerN) => {
    const entry = state.myTeam.roster.find((r) => r.playerN === playerN);
    if (!entry) return;
    if (!confirm(`Drop ${playerByN[playerN].name}? ${entry.price} refunded. (Use this for round 3 transfer market.)`)) return;
    setState((s) => {
      const ps = { ...s.playerStatus };
      delete ps[playerN];
      return {
        ...s,
        myTeam: { ...s.myTeam, roster: s.myTeam.roster.filter((r) => r.playerN !== playerN) },
        playerStatus: ps,
        history: [...s.history, { type: "drop", playerN, price: entry.price }].slice(-100),
      };
    });
  };

  const jumpTo = (n) => {
    const idx = PLAYERS.findIndex((p) => p.n === n);
    if (idx >= 0) setState((s) => ({ ...s, currentIdx: idx }));
  };

  const resetAll = () => {
    if (!confirm("RESET all auction data? Cannot be undone.")) return;
    setState(makeInitialState());
  };

  const auctionDone = state.currentIdx >= PLAYERS.length;

  const searchResults = useMemo(() => {
    if (!search.trim()) return [];
    const q = search.toLowerCase();
    return PLAYERS.filter(
      (p) => p.name.toLowerCase().includes(q) || p.club.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [search]);

  if (!loaded) {
    return <div style={{ padding: 40, color: "#a3ff4f", fontFamily: "monospace" }}>Loading...</div>;
  }

  return (
    <div className="root">
      <style>{CSS}</style>

      {/* TOP BAR */}
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">⚽</div>
          <div>
            <div className="brand-title">AUCTION CO-PILOT</div>
            <div className="brand-sub">fifa 23 · personal decision engine</div>
          </div>
        </div>
        <div className="topstats">
          <Stat label="PICK" value={`${Math.min(state.currentIdx + 1, PLAYERS.length)}/${PLAYERS.length}`} />
          <Stat label="MY SQUAD" value={`${myStats.slotsUsed}/${MAX_SQUAD}`} />
          <Stat label="PURSE" value={myStats.remaining} hi />
          <Stat label="SPENT" value={myStats.spent} />
        </div>
        <button className="danger" onClick={resetAll}>RESET</button>
      </header>

      {/* MY TEAM HERO */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-head">
            <input
              className="team-name-input"
              value={state.myTeam.name}
              onChange={(e) => renameTeam(e.target.value)}
              spellCheck={false}
            />
            <button className="bonus-btn" onClick={addBonus} title="+5% quiz bonus">
              +5%{state.myTeam.bonusSteps > 0 ? ` ×${state.myTeam.bonusSteps}` : ""}
            </button>
          </div>

          <div className="purse-block">
            <div className="purse-main">
              <span className="purse-val">{myStats.remaining}</span>
              <span className="purse-sep">/</span>
              <span className="purse-total">{myStats.purse}</span>
            </div>
            <div className="purse-bar">
              <div className="purse-fill" style={{ width: `${(myStats.remaining / myStats.purse) * 100}%` }} />
            </div>
            <div className="purse-meta">
              <span>SPENT <b>{myStats.spent}</b></span>
              <span>·</span>
              <span>{myStats.slotsLeft} slots left</span>
              {myStats.minSlotsLeft > 0 && <><span>·</span><span className="warn">need {myStats.minSlotsLeft} more for minimum</span></>}
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="needs-title">POSITION NEEDS</div>
          <div className="needs-grid">
            {["GK", "DEF", "MID", "FWD"].map((k) => {
              const need = myStats.needs[k];
              const status = need.have < need.min ? "under" : need.have >= need.max ? "cap" : "ok";
              return (
                <div key={k} className={`need-cell ${status}`}>
                  <div className="nc-pos" style={{ color: POS_COLORS[k] }}>{k}</div>
                  <div className="nc-count">
                    <span className="nc-have">{need.have}</span>
                    <span className="nc-sep">/</span>
                    <span className="nc-min">{need.min}</span>
                    <span className="nc-max">–{need.max}</span>
                  </div>
                  <div className="nc-tag">
                    {need.mustGet > 0 ? `NEED ${need.mustGet}` : status === "cap" ? "FULL" : "OK"}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="hero-stats">
            <div><div className="hs-l">AVG RATING</div><div className="hs-v">{myStats.avgRating.toFixed(1)}</div></div>
            <div><div className="hs-l">TOTAL STR</div><div className="hs-v">{myStats.strengthScore}</div></div>
            <div><div className="hs-l">STARS 86+</div><div className="hs-v">{myStats.starPlayers}</div></div>
          </div>
        </div>
      </section>

      {/* SEARCH */}
      <div className="searchbar">
        <input
          className="search"
          placeholder="Search player or club… (jumps to that pick)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {searchResults.length > 0 && (
          <div className="search-results">
            {searchResults.map((p) => {
              const status = state.playerStatus[p.n];
              return (
                <div
                  key={p.n}
                  className="sr-row"
                  onClick={() => { jumpTo(p.n); setSearch(""); }}
                >
                  <span className="sr-n">#{p.n}</span>
                  <span className="sr-name">{p.name}</span>
                  <span className="sr-pos" style={{ color: POS_COLORS[p.pos] }}>{p.pos}</span>
                  <span className="sr-club">{p.club}</span>
                  <span className="sr-rating">{p.rating}</span>
                  <span className="sr-base">{p.base}</span>
                  {status && <span className={`sr-st st-${status}`}>{status === "mine" ? "MINE" : status.toUpperCase()}</span>}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* CURRENT PLAYER + RECOMMENDATION */}
      <section className="spotlight">
        {auctionDone ? (
          <div className="done">AUCTION COMPLETE</div>
        ) : (
          <>
            <div className="sp-player">
              <div className="sp-pick">
                <div className="sp-pick-l">PICK</div>
                <div className="sp-pick-n">#{currentPlayer.n}</div>
              </div>
              <div className="sp-info">
                <div className="sp-pos-tag" style={{ background: POS_COLORS[currentPlayer.pos] }}>
                  {POS_LABEL[currentPlayer.pos]}
                </div>
                <div className="sp-name">{currentPlayer.name}</div>
                <div className="sp-meta">
                  <span>{currentPlayer.club}</span>
                  <span className="dot">·</span>
                  <span>RATING <b>{currentPlayer.rating}</b></span>
                  <span className="dot">·</span>
                  <span>BASE <b>{currentPlayer.base}</b></span>
                </div>
              </div>
            </div>

            {rec && (
              <div className="sp-rec" style={{ borderColor: rec.color }}>
                <div className="rec-verdict" style={{ color: rec.color }}>
                  {rec.verdict}
                </div>
                <div className="rec-maxbid">
                  <div className="rec-mb-l">MAX BID</div>
                  <div className="rec-mb-v" style={{ color: rec.color }}>
                    {rec.tier === 0 ? "—" : rec.maxBid}
                  </div>
                </div>
                <div className="rec-reasons">
                  {rec.reasons.map((r, i) => (
                    <div key={i} className="rec-reason">› {r}</div>
                  ))}
                </div>
                {rec.tier > 0 && (
                  <div className="rec-extras">
                    <span>fair {rec.fairValue}</span>
                    <span>·</span>
                    <span>safe {rec.safeMax}</span>
                    <span>·</span>
                    <span>{rec.betterRemaining} better {currentPlayer.pos} ahead</span>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </section>

      {/* SCARCITY LOOK-AHEAD */}
      <section className="scarcity">
        <div className="sc-head">
          <div className="sc-title">REMAINING IN QUEUE (after current pick)</div>
          <button className="toggle-queue" onClick={() => setShowQueue(!showQueue)}>
            {showQueue ? "HIDE FULL QUEUE ▴" : "SHOW FULL QUEUE ▾"}
          </button>
        </div>
        <div className="sc-grid">
          {["GK", "DEF", "MID", "FWD"].map((k) => {
            const list = scarcity[k];
            const top = list.slice(0, 5);
            const need = myStats.needs[k];
            const urgent = need.mustGet > 0 && list.length <= need.mustGet + 1;
            return (
              <div key={k} className={`sc-col ${urgent ? "urgent" : ""}`}>
                <div className="sc-col-head">
                  <span className="sc-pos" style={{ color: POS_COLORS[k] }}>{k}</span>
                  <span className="sc-count">{list.length} left</span>
                  {urgent && <span className="sc-urgent">⚠ SCARCE</span>}
                </div>
                <div className="sc-list">
                  {top.map((p) => (
                    <div key={p.n} className="sc-row" onClick={() => jumpTo(p.n)}>
                      <span className="sc-rn">#{p.n}</span>
                      <span className="sc-rname">{p.name}</span>
                      <span className="sc-rrating">{p.rating}</span>
                      <span className="sc-rbase">{p.base}</span>
                    </div>
                  ))}
                  {list.length > 5 && (
                    <div className="sc-more">+ {list.length - 5} more</div>
                  )}
                  {list.length === 0 && <div className="sc-empty">none remaining</div>}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {showQueue && (
        <section className="fullqueue">
          <div className="fq-head">NEXT 20 IN QUEUE</div>
          <div className="fq-list">
            {PLAYERS.slice(state.currentIdx + 1, state.currentIdx + 21).map((p) => {
              const st = state.playerStatus[p.n];
              return (
                <div key={p.n} className={`fq-row ${st ? `st-${st}` : ""}`} onClick={() => jumpTo(p.n)}>
                  <span className="fq-n">#{p.n}</span>
                  <span className="fq-pos" style={{ color: POS_COLORS[p.pos] }}>{p.pos}</span>
                  <span className="fq-name">{p.name}</span>
                  <span className="fq-club">{p.club}</span>
                  <span className="fq-rating">{p.rating}</span>
                  <span className="fq-base">{p.base}</span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* MY ROSTER */}
      <section className="roster-section">
        <div className="rs-head">
          <div className="rs-title">MY ROSTER ({myStats.slotsUsed}/{MAX_SQUAD})</div>
          <div className="rs-summary">
            total spent <b>{myStats.spent}</b> · avg {myStats.avgRating.toFixed(1)}
          </div>
        </div>
        {myStats.roster.length === 0 ? (
          <div className="rs-empty">No players yet. Bids will appear here.</div>
        ) : (
          <div className="rs-grid">
            {["GK", "DEF", "MID", "FWD"].map((k) => {
              const ps = myStats.roster.filter((p) => p.pos === k);
              if (ps.length === 0) return null;
              return (
                <div key={k} className="rs-col">
                  <div className="rs-col-head" style={{ color: POS_COLORS[k] }}>
                    {POS_LABEL[k]}S ({ps.length})
                  </div>
                  {ps.map((p) => (
                    <div key={p.n} className="rs-row">
                      <span className="rs-name">{p.name}</span>
                      <span className="rs-rating">{p.rating}</span>
                      <span className="rs-price">{p.price}</span>
                      <button className="rs-drop" onClick={() => dropFromRoster(p.n)} title="Drop (refund)">✕</button>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ACTION BAR */}
      {!auctionDone && (
        <footer className="actionbar">
          <div className="ab-player">
            <span className="ab-pos" style={{ background: POS_COLORS[currentPlayer.pos] }}>{currentPlayer.pos}</span>
            <span className="ab-name">{currentPlayer.name}</span>
            <span className="ab-rating">R{currentPlayer.rating}</span>
          </div>
          <div className="ab-main">
            <input
              ref={priceRef}
              type="number"
              className="price-input"
              placeholder="PRICE"
              value={priceInput}
              onChange={(e) => setPriceInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && priceInput) buyIt(priceInput);
              }}
            />
            <button className="btn-buy" onClick={() => buyIt(priceInput)} disabled={!priceInput}>
              I WON IT
            </button>
            <button className="btn-taken" onClick={markTaken}>
              SOMEONE ELSE GOT IT
            </button>
            <button className="btn-unsold" onClick={markUnsold}>
              UNSOLD / PASS
            </button>
            <button className="btn-undo" onClick={undo} disabled={!state.history.length}>
              UNDO
            </button>
          </div>
        </footer>
      )}

      <div className="legend">
        <span>Press Enter after typing price to confirm "I WON IT"</span>
        <span>·</span>
        <span>Recommendations auto-update as the queue shrinks</span>
        <span>·</span>
        <span>State auto-saves</span>
      </div>
    </div>
  );
}

function Stat({ label, value, hi }) {
  return (
    <div className="stat">
      <div className="stat-l">{label}</div>
      <div className={`stat-v ${hi ? "hi" : ""}`}>{value}</div>
    </div>
  );
}

// ============ STYLES ============
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;700&display=swap');

.root {
  --bg: #0a0f0a;
  --panel: #111711;
  --panel2: #161d16;
  --line: #1f291f;
  --text: #e8f0e5;
  --dim: #7a8978;
  --accent: #a3ff4f;
  --accent2: #4fd1ff;
  --amber: #ffb347;
  --red: #ff4f6b;
  font-family: 'IBM Plex Sans', sans-serif;
  background: radial-gradient(ellipse at top, #0f1a0f 0%, var(--bg) 60%);
  color: var(--text);
  min-height: 100vh;
  padding: 14px;
  box-sizing: border-box;
}
.root * { box-sizing: border-box; }
button { font-family: 'IBM Plex Mono', monospace; cursor: pointer; }
input { font-family: 'IBM Plex Mono', monospace; }

/* TOPBAR */
.topbar {
  display: flex; align-items: center; gap: 18px;
  padding: 14px 18px; background: var(--panel);
  border: 1px solid var(--line); border-radius: 4px;
}
.brand { display: flex; align-items: center; gap: 14px; flex: 1; }
.brand-mark {
  font-size: 30px; width: 46px; height: 46px;
  display: grid; place-items: center;
  background: linear-gradient(135deg, var(--accent) 0%, #5ad018 100%);
  border-radius: 4px;
  filter: drop-shadow(0 0 10px rgba(163,255,79,0.35));
}
.brand-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 26px; letter-spacing: 2.5px; color: var(--accent); line-height: 1;
}
.brand-sub {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 10px; letter-spacing: 1px; color: var(--dim);
  text-transform: uppercase; margin-top: 4px;
}
.topstats { display: flex; gap: 20px; }
.stat { text-align: right; }
.stat-l { font-family: 'IBM Plex Mono', monospace; font-size: 9px; letter-spacing: 1.5px; color: var(--dim); }
.stat-v { font-family: 'Bebas Neue', sans-serif; font-size: 28px; color: var(--text); line-height: 1; }
.stat-v.hi { color: var(--accent); }
.danger {
  background: transparent; color: var(--red);
  border: 1px solid var(--red); padding: 8px 14px;
  font-size: 11px; letter-spacing: 1.5px; border-radius: 2px;
}
.danger:hover { background: var(--red); color: #000; }

/* HERO */
.hero {
  display: grid; grid-template-columns: 1fr 1.2fr;
  gap: 14px; margin-top: 12px;
}
.hero-left, .hero-right {
  background: var(--panel); border: 1px solid var(--line);
  border-radius: 4px; padding: 18px;
}
.hero-left { border-left: 4px solid var(--accent); }
.hero-head {
  display: flex; align-items: center; gap: 10px; margin-bottom: 14px;
}
.team-name-input {
  flex: 1; background: transparent; color: var(--text);
  border: none; border-bottom: 1px solid var(--line);
  font-family: 'Bebas Neue', sans-serif;
  font-size: 30px; letter-spacing: 2px; padding: 4px 2px;
  outline: none;
}
.team-name-input:focus { border-bottom-color: var(--accent); }
.bonus-btn {
  background: transparent; color: var(--amber);
  border: 1px solid #3a2a0a; padding: 6px 12px;
  font-size: 11px; border-radius: 2px; letter-spacing: 1px;
}
.bonus-btn:hover { background: var(--amber); color: #000; }

.purse-main {
  font-family: 'Bebas Neue', sans-serif;
  display: flex; align-items: baseline; gap: 6px;
}
.purse-val { font-size: 72px; color: var(--accent); line-height: 0.9; }
.purse-sep { color: var(--dim); font-size: 32px; }
.purse-total { font-size: 22px; color: var(--dim); }
.purse-bar {
  height: 6px; background: #0a100a; border-radius: 3px;
  overflow: hidden; margin-top: 8px;
}
.purse-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), #5ad018);
  box-shadow: 0 0 12px rgba(163,255,79,0.4);
}
.purse-meta {
  margin-top: 10px; font-family: 'IBM Plex Mono', monospace;
  font-size: 11px; color: var(--dim);
  display: flex; gap: 8px; flex-wrap: wrap;
}
.purse-meta b { color: var(--text); }
.purse-meta .warn { color: var(--amber); }

.needs-title {
  font-family: 'IBM Plex Mono', monospace; font-size: 10px;
  letter-spacing: 1.5px; color: var(--dim); margin-bottom: 10px;
}
.needs-grid {
  display: grid; grid-template-columns: repeat(4, 1fr);
  gap: 8px; margin-bottom: 14px;
}
.need-cell {
  background: #0a100a; border: 1px solid var(--line);
  padding: 10px 6px; text-align: center; border-radius: 2px;
}
.need-cell.under { border-color: var(--red); }
.need-cell.cap { border-color: var(--amber); opacity: 0.7; }
.nc-pos { font-family: 'IBM Plex Mono', monospace; font-size: 10px; font-weight: 700; letter-spacing: 1.5px; }
.nc-count { font-family: 'Bebas Neue', sans-serif; margin-top: 4px; }
.nc-have { font-size: 32px; line-height: 1; }
.nc-sep { color: var(--dim); margin: 0 2px; font-size: 14px; }
.nc-min { color: var(--dim); font-size: 16px; }
.nc-max { color: var(--dim); font-size: 12px; }
.nc-tag {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 9px; margin-top: 4px; letter-spacing: 0.5px;
  color: var(--dim);
}
.need-cell.under .nc-tag { color: var(--red); font-weight: 700; }
.need-cell.cap .nc-tag { color: var(--amber); }

.hero-stats {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 8px; padding-top: 12px; border-top: 1px solid var(--line);
}
.hero-stats > div { text-align: center; }
.hs-l { font-family: 'IBM Plex Mono', monospace; font-size: 9px; color: var(--dim); letter-spacing: 1px; }
.hs-v { font-family: 'Bebas Neue', sans-serif; font-size: 26px; color: var(--text); line-height: 1; margin-top: 2px; }

/* SEARCH */
.searchbar { position: relative; margin-top: 12px; }
.search {
  width: 100%; background: var(--panel); border: 1px solid var(--line);
  color: var(--text); padding: 10px 14px; font-size: 13px;
  border-radius: 3px; outline: none;
}
.search:focus { border-color: var(--accent); }
.search-results {
  position: absolute; top: 100%; left: 0; right: 0;
  background: var(--panel2); border: 1px solid var(--line);
  margin-top: 4px; z-index: 30; border-radius: 3px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.8);
}
.sr-row {
  display: grid; grid-template-columns: 40px 1.3fr 50px 1fr 40px 40px auto;
  gap: 10px; padding: 8px 12px; font-size: 12px; cursor: pointer;
  align-items: center; border-bottom: 1px solid var(--line);
}
.sr-row:hover { background: #1c261c; }
.sr-n { color: var(--dim); font-family: 'IBM Plex Mono', monospace; }
.sr-pos { font-family: 'IBM Plex Mono', monospace; font-weight: 700; font-size: 10px; }
.sr-club { color: var(--dim); font-size: 11px; }
.sr-rating { color: var(--accent); font-weight: 700; text-align: right; }
.sr-base { color: var(--amber); text-align: right; }
.sr-st { padding: 2px 6px; border-radius: 2px; font-size: 9px; font-weight: 700; font-family: 'IBM Plex Mono', monospace; }
.st-mine { background: var(--accent); color: #000; }
.st-taken { background: var(--red); color: #000; }
.st-skipped { background: var(--dim); color: #000; }

/* SPOTLIGHT */
.spotlight {
  display: grid; grid-template-columns: 1.2fr 1fr;
  gap: 14px; margin-top: 12px;
}
.sp-player {
  background: linear-gradient(90deg, var(--panel) 0%, #1a241a 100%);
  border: 1px solid var(--line); border-left: 4px solid var(--accent);
  border-radius: 4px; padding: 20px;
  display: flex; align-items: center; gap: 18px;
}
.sp-pick { text-align: center; padding-right: 16px; border-right: 1px solid var(--line); }
.sp-pick-l { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: var(--dim); letter-spacing: 2px; }
.sp-pick-n { font-family: 'Bebas Neue', sans-serif; font-size: 52px; color: var(--accent); line-height: 0.9; }
.sp-info { flex: 1; min-width: 0; }
.sp-pos-tag {
  display: inline-block; padding: 3px 10px; color: #000;
  font-family: 'IBM Plex Mono', monospace; font-size: 10px;
  font-weight: 700; letter-spacing: 1.5px; border-radius: 2px;
}
.sp-name {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 44px; line-height: 1; margin-top: 8px; letter-spacing: 1px;
  overflow-wrap: anywhere;
}
.sp-meta {
  margin-top: 10px; font-family: 'IBM Plex Mono', monospace;
  font-size: 12px; color: var(--dim);
}
.sp-meta b { color: var(--accent); font-weight: 700; }
.sp-meta .dot { margin: 0 8px; color: #3a4a38; }

.sp-rec {
  background: var(--panel); border: 2px solid;
  border-radius: 4px; padding: 18px;
  display: flex; flex-direction: column; gap: 10px;
  position: relative; overflow: hidden;
}
.sp-rec::before {
  content: ''; position: absolute; inset: 0;
  background: radial-gradient(circle at top right, currentColor 0%, transparent 50%);
  opacity: 0.05; pointer-events: none;
}
.rec-verdict {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 56px; line-height: 1; letter-spacing: 3px;
  text-shadow: 0 0 20px currentColor;
}
.rec-maxbid {
  display: flex; align-items: baseline; gap: 10px;
  padding-bottom: 10px; border-bottom: 1px solid var(--line);
}
.rec-mb-l { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: var(--dim); letter-spacing: 2px; }
.rec-mb-v { font-family: 'Bebas Neue', sans-serif; font-size: 38px; line-height: 1; }
.rec-reasons { display: flex; flex-direction: column; gap: 3px; }
.rec-reason { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--text); }
.rec-extras {
  margin-top: auto; padding-top: 6px;
  font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: var(--dim);
  display: flex; gap: 6px; flex-wrap: wrap;
}

.done {
  grid-column: 1 / -1; text-align: center; padding: 40px;
  font-family: 'Bebas Neue', sans-serif; font-size: 36px;
  color: var(--accent); letter-spacing: 4px;
  background: var(--panel); border: 1px solid var(--line); border-radius: 4px;
}

/* SCARCITY */
.scarcity {
  margin-top: 12px; background: var(--panel);
  border: 1px solid var(--line); border-radius: 4px; padding: 14px;
}
.sc-head {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 10px;
}
.sc-title {
  font-family: 'IBM Plex Mono', monospace; font-size: 11px;
  letter-spacing: 1.5px; color: var(--dim);
}
.toggle-queue {
  background: transparent; color: var(--dim);
  border: 1px dashed var(--line); padding: 5px 10px;
  font-size: 10px; letter-spacing: 1px; border-radius: 2px;
}
.toggle-queue:hover { color: var(--accent); border-color: var(--accent); }
.sc-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.sc-col {
  background: #0a100a; border: 1px solid var(--line);
  border-radius: 2px; padding: 10px;
}
.sc-col.urgent { border-color: var(--red); box-shadow: 0 0 0 1px var(--red) inset; }
.sc-col-head {
  display: flex; align-items: center; gap: 8px;
  padding-bottom: 8px; border-bottom: 1px solid var(--line); margin-bottom: 6px;
}
.sc-pos { font-family: 'Bebas Neue', sans-serif; font-size: 22px; letter-spacing: 1px; }
.sc-count { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--dim); flex: 1; }
.sc-urgent { font-family: 'IBM Plex Mono', monospace; font-size: 9px; color: var(--red); font-weight: 700; letter-spacing: 0.5px; }
.sc-row {
  display: grid; grid-template-columns: 34px 1fr 30px 30px;
  gap: 6px; font-family: 'IBM Plex Mono', monospace;
  font-size: 11px; padding: 3px 2px; cursor: pointer; align-items: center;
}
.sc-row:hover { background: #1a241a; }
.sc-rn { color: #4a5a48; }
.sc-rname { color: var(--text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.sc-rrating { color: var(--accent); text-align: right; font-weight: 700; }
.sc-rbase { color: var(--amber); text-align: right; }
.sc-more, .sc-empty {
  font-family: 'IBM Plex Mono', monospace; font-size: 10px;
  color: var(--dim); padding: 4px 2px; font-style: italic;
}

/* FULL QUEUE */
.fullqueue {
  margin-top: 12px; background: var(--panel);
  border: 1px solid var(--line); border-radius: 4px; padding: 14px;
}
.fq-head {
  font-family: 'IBM Plex Mono', monospace; font-size: 11px;
  letter-spacing: 1.5px; color: var(--dim); margin-bottom: 10px;
}
.fq-list { display: flex; flex-direction: column; gap: 1px; }
.fq-row {
  display: grid; grid-template-columns: 40px 40px 1.5fr 1fr 40px 40px;
  gap: 10px; padding: 4px 6px; font-family: 'IBM Plex Mono', monospace;
  font-size: 11px; cursor: pointer; align-items: center;
  border-bottom: 1px solid #0f1a0f;
}
.fq-row:hover { background: #1a241a; }
.fq-row.st-mine { background: #0f1a0a; opacity: 0.5; }
.fq-row.st-taken { opacity: 0.3; text-decoration: line-through; }
.fq-row.st-skipped { opacity: 0.3; }
.fq-n { color: #4a5a48; }
.fq-pos { font-weight: 700; font-size: 10px; }
.fq-name { color: var(--text); }
.fq-club { color: var(--dim); }
.fq-rating { color: var(--accent); text-align: right; font-weight: 700; }
.fq-base { color: var(--amber); text-align: right; }

/* ROSTER */
.roster-section {
  margin-top: 12px; background: var(--panel);
  border: 1px solid var(--line); border-radius: 4px; padding: 14px;
}
.rs-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 10px; }
.rs-title { font-family: 'Bebas Neue', sans-serif; font-size: 22px; letter-spacing: 1.5px; color: var(--accent); }
.rs-summary { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--dim); }
.rs-summary b { color: var(--text); }
.rs-empty { text-align: center; padding: 20px; color: var(--dim); font-family: 'IBM Plex Mono', monospace; font-size: 12px; }
.rs-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
.rs-col {}
.rs-col-head {
  font-family: 'IBM Plex Mono', monospace; font-size: 10px;
  font-weight: 700; letter-spacing: 1px; margin-bottom: 6px;
  padding-bottom: 4px; border-bottom: 1px solid var(--line);
}
.rs-row {
  display: grid; grid-template-columns: 1fr 28px 36px 24px;
  gap: 6px; font-family: 'IBM Plex Mono', monospace;
  font-size: 11px; padding: 3px 2px; align-items: center;
}
.rs-name { color: var(--text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rs-rating { color: var(--accent); text-align: right; font-weight: 700; }
.rs-price { color: var(--amber); text-align: right; }
.rs-drop {
  background: transparent; border: 1px solid var(--red);
  color: var(--red); padding: 0 4px; font-size: 10px; border-radius: 2px;
}
.rs-drop:hover { background: var(--red); color: #000; }

/* ACTION BAR */
.actionbar {
  position: sticky; bottom: 8px; margin-top: 14px;
  background: #0a0f0a; border: 2px solid var(--accent);
  box-shadow: 0 -8px 32px rgba(0,0,0,0.9), 0 0 24px rgba(163,255,79,0.15);
  border-radius: 4px; padding: 14px 18px;
  display: flex; align-items: center; gap: 16px; z-index: 20;
}
.ab-player {
  display: flex; align-items: center; gap: 10px;
  padding-right: 16px; border-right: 1px solid var(--line);
  min-width: 260px;
}
.ab-pos {
  padding: 2px 8px; color: #000; font-weight: 700;
  font-family: 'IBM Plex Mono', monospace; font-size: 10px;
  letter-spacing: 1px; border-radius: 2px;
}
.ab-name { font-family: 'Bebas Neue', sans-serif; font-size: 22px; letter-spacing: 1px; }
.ab-rating { color: var(--accent); font-family: 'IBM Plex Mono', monospace; font-weight: 700; font-size: 11px; }
.ab-main { flex: 1; display: flex; gap: 8px; align-items: center; }
.price-input {
  background: #0a100a; color: var(--accent);
  border: 2px solid var(--accent); padding: 11px 14px;
  font-size: 22px; font-weight: 700; width: 120px;
  border-radius: 2px; outline: none;
  font-family: 'Bebas Neue', sans-serif; letter-spacing: 2px;
}
.btn-buy, .btn-taken, .btn-unsold, .btn-undo {
  padding: 12px 16px; border-radius: 2px;
  font-size: 11px; letter-spacing: 1.5px; font-weight: 700;
  border: 1px solid;
}
.btn-buy {
  background: var(--accent); color: #000; border-color: var(--accent);
}
.btn-buy:hover:not(:disabled) {
  box-shadow: 0 0 16px rgba(163,255,79,0.5);
  transform: translateY(-1px);
}
.btn-buy:disabled { opacity: 0.35; cursor: not-allowed; }
.btn-taken {
  background: transparent; color: var(--dim); border-color: var(--line);
}
.btn-taken:hover { color: var(--red); border-color: var(--red); }
.btn-unsold {
  background: transparent; color: var(--dim); border-color: var(--line);
}
.btn-unsold:hover { color: var(--amber); border-color: var(--amber); }
.btn-undo {
  background: transparent; color: var(--dim); border-color: var(--line);
}
.btn-undo:hover:not(:disabled) { color: var(--accent2); border-color: var(--accent2); }
.btn-undo:disabled { opacity: 0.3; cursor: not-allowed; }

.legend {
  margin-top: 10px;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 10px; color: var(--dim);
  display: flex; gap: 10px; justify-content: center;
  letter-spacing: 0.5px; flex-wrap: wrap;
}

@media (max-width: 1100px) {
  .hero { grid-template-columns: 1fr; }
  .spotlight { grid-template-columns: 1fr; }
  .sc-grid { grid-template-columns: repeat(2, 1fr); }
  .rs-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 700px) {
  .topstats { display: none; }
  .sc-grid, .rs-grid { grid-template-columns: 1fr; }
  .actionbar { flex-direction: column; align-items: stretch; }
  .ab-player { min-width: 0; border-right: none; border-bottom: 1px solid var(--line); padding-bottom: 10px; }
  .ab-main { flex-wrap: wrap; }
}
`;
