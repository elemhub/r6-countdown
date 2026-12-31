/** Operator names by side (used by the randomizer) and the ones highlighted on the home page. */
export type Side = 'attack' | 'defence';

export const ATTACKERS = 'Sledge,Thatcher,Ash,Thermite,Twitch,Montagne,Glaz,Fuze,Blitz,IQ,Buck,Blackbeard,Capitão,Hibana,Jackal,Ying,Zofia,Dokkaebi,Lion,Finka,Maverick,Nomad,Gridlock,Nøkk,Amaru,Kali,Iana,Ace,Zero,Flores,Osa,Sens,Grim,Brava,Ram,Deimos,Striker,Rauora,Solid Snake'.split(',');
export const DEFENDERS = 'Smoke,Mute,Castle,Pulse,Doc,Rook,Kapkan,Tachanka,Jäger,Bandit,Frost,Valkyrie,Caveira,Echo,Mira,Lesion,Ela,Vigil,Maestro,Alibi,Clash,Kaid,Mozzie,Warden,Goyo,Wamai,Oryx,Melusi,Aruni,Thunderbird,Thorn,Azami,Solis,Fenrir,Tubarão,Skopós,Sentry,Denari,Noor'.split(',');

/** Latest operators to arrive or change. Texts: messages -> SiegeHome.featured.<id>. */
/** `icon` is a file in public/operators; without it the card shows the initials (`mono`). */
export const FEATURED: { id: string; name: string; mono: string; side: Side; icon?: string }[] = [
    { id: 'doc', name: 'Doc', mono: 'DO', side: 'defence', icon: 'doc-y11s4.png' },
    { id: 'noor', name: 'Noor', mono: 'NO', side: 'defence' },
    { id: 'dokkaebi', name: 'Dokkaebi', mono: 'DK', side: 'attack', icon: 'dokkaebi' },
    { id: 'solid-snake', name: 'Solid Snake', mono: 'SN', side: 'attack', icon: 'solid-snake.png' },
    { id: 'thatcher', name: 'Thatcher', mono: 'TH', side: 'attack', icon: 'thatcher' },
    { id: 'denari', name: 'Denari', mono: 'DE', side: 'defence', icon: 'denari' },
];
