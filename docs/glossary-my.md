# Myanmar glossary

Every translator of multiverse uses this file. It fixes the spelling of every name and term that comes up more than once in `data/recaps-*.js`, `data/eastereggs-*.js` and `data/story.js`. If a word is in the table, use the table's spelling exactly. If a name is not in the table, transliterate it by sound using the rules in section 1.4, and use that same spelling everywhere in your file.

## 1. Style rules

### 1.1 Script

- Use Myanmar Unicode only. Never use Zawgyi.
- Type the vowel sign E (U+1031) after its consonant and after any medial, the way Unicode stores it: ကေ is U+1000 U+1031, and ပြော is U+1015 U+103C U+1031 U+102C. A U+1031 at the start of a word or straight after a space is Zawgyi. So is any character in U+1060 to U+109F.
- Stacked consonants use the virama (U+1039), for example ကပ္ပတိန် and ဒစ္စနေး.

### 1.2 Voice

- Write in spoken Myanmar, friendly, like a Myanmar movie recap page talking to a friend.
- End sentences with တယ်, ပါတယ်, ခဲ့တယ်, တာပေါ့, နေတယ်, လိုက်တယ်. Don't use written endings such as သည်, ၏, ၍ or ၎င်း.
- Use ရဲ့ for "of" and the possessive, တွေ for plurals, နဲ့ for "and" or "with", ကို for objects and က or ဟာ for subjects.
- Use ။ to end a sentence and ၊ for a comma. Normal quotation marks (“ ”) stay as they are.
- Example: တိုနီ စတာ့ခ် (Tony Stark) ဟာ ဂူထဲမှာ သံချပ်ကာဝတ်စုံ တစ်စုံကို ဆောက်ပြီး ထွက်ပြေးခဲ့တယ်။ နောက်ပိုင်းမှာ တိုနီက “ကျွန်တော်က အိုင်ယွန်မန်းပါ” လို့ ကမ္ဘာကြီးကို ကြေညာလိုက်တာပေါ့။

### 1.3 Names

- Write names of people, places, teams and things in Myanmar script.
- The first time a name appears in a recap, a story chapter or an easter egg, put the English after it in brackets: တိုနီ စတာ့ခ် (Tony Stark). After that, in the same recap, chapter or egg, use the Myanmar only.
- A full name in the table also gives the short form. Use the first word for a first name (တိုနီ) and the last word for a surname (စတာ့ခ်), unless the table says otherwise.
- A hero name, such as Iron Man or Black Widow, is also a name. Write it in Myanmar script with the English in brackets the first time: အိုင်ယွန်မန်း (Iron Man).
- Initialisms and a few names that Myanmar fans always write in Latin letters stay in English. The table marks them "keep English". Examples: S.H.I.E.L.D., TVA, MCU, X-Men, J.A.R.V.I.S.
- Myanmar has no capital letters, so you don't need "the". "The Collector" is just ကော်လက်တာ.

### 1.4 Transliterating a new name

- Spell by English sound, not by letters: -er at the end becomes ာ (Banner → ဘန်နာ), a final s becomes စ် (Rogers → ရော်ဂျာစ်), th becomes သ (Thanos → သာနို့စ်), v becomes ဗ, f becomes ဖ, z becomes ဇ, and j becomes ဂျ.
- Put a space between the first name and the surname, as in the table.
- Don't translate the meaning of a personal name. Hero names are transliterated too. The only translated names are marked "translated" in the table.

### 1.5 Titles

- Film and series titles stay in English, exactly as in `data/titles.js`: Iron Man 2, Loki, Daredevil: Born Again. Don't translate them, and don't transliterate them.
- When a title could be confused with a character, add ဇာတ်ကား (film) or ဇာတ်လမ်းတွဲ (series) after it: Iron Man ဇာတ်ကားမှာ၊ Loki ဇာတ်လမ်းတွဲရဲ့ ရာသီ ၂ မှာ။
- Comic book titles stay in English too: Amazing Fantasy #15, Secret Wars.

### 1.6 Numbers

- Use Myanmar digits in running text: ၁၉၄၃ ခုနှစ်၊ ငါးနှစ်၊ ၁၄၀၀၀၆၀၅ ခု။
- Earth numbers use Myanmar digits too: ကမ္ဘာ-၆၁၆ (Earth-616).
- Titles keep their own digits (Iron Man 2, Guardians of the Galaxy Vol. 3). Comic issue numbers inside a title stay as written (#15).

### 1.7 What never changes

- Never change ids, keys, URLs or anything in `sources` arrays. Translate only the text values.
- Easter egg `kind` values stay in English in the data. The Myanmar labels in section 2.7 are for the interface.

### 1.8 Disputed facts

- When the English says a fact is disputed, keep that in Myanmar. Use the words in section 2.7, for example: ဒီအချက်က အငြင်းပွားဆဲပါ။

## 2. Glossary

How to read the note column:

- **sourced** means Myanmar writers already use this spelling. The codes in brackets are listed in section 3. "One source" means only one Myanmar source was found.
- **transliterated** means no settled Myanmar spelling was found, so it is spelled by sound.
- **translated** means the meaning is translated, not the sound.
- **keep English** means Myanmar fans write it in Latin letters, so we do too.

### 2.1 Characters

#### Iron Man and the Starks

| English | Myanmar | Note |
|---|---|---|
| Tony Stark | တိုနီ စတာ့ခ် | sourced [W] [YY] |
| Iron Man | အိုင်ယွန်မန်း | transliterated; [W] translates it as သံမဏိလူသား, which we don't use |
| Howard Stark | ဟောဝပ် စတာ့ခ် | transliterated |
| Pepper Potts | ပက်ပါ ပေါ့တ်စ် | transliterated |
| James "Rhodey" Rhodes | ဂျိမ်းစ် ရိုးဒ်စ် | transliterated; "Rhodey" is ရိုဒီ |
| War Machine | ဝေါ မရှင်း | transliterated |
| Happy Hogan | ဟက်ပီ ဟိုဂင် | transliterated |
| Obadiah Stane | အိုဘာဒိုင်ယာ စတိန်း | transliterated |
| Yinsen | ယင်ဆင် | transliterated |
| Ivan Vanko | အိုင်ဗန် ဗန်ကို | transliterated |
| Justin Hammer | ဂျပ်စတင် ဟမ်မာ | transliterated |
| Aldrich Killian | အယ်လ်ဒရစ်ချ် ကီလီယန် | transliterated |
| J.A.R.V.I.S. | J.A.R.V.I.S. | keep English |
| E.D.I.T.H. | E.D.I.T.H. | keep English |
| Riri Williams | ရီရီ ဝီလျံစ် | transliterated |
| Ironheart | အိုင်ယွန်ဟတ် | transliterated |
| Parker Robbins (the Hood) | ပါကာ ရော်ဘင်စ် | transliterated; "the Hood" is ဟုဒ် |

#### Captain America's circle

| English | Myanmar | Note |
|---|---|---|
| Steve Rogers | စတိဗ် ရော်ဂျာစ် | sourced [JD] [YY] [GC] |
| Captain America | ကပ္ပတိန် အမေရိက | sourced [CO] [GC] |
| Cap | ကပ် | sourced, one source [GC] |
| Bucky Barnes | ဘတ်ကီ ဘားန်းစ် | transliterated |
| Winter Soldier | ဝင်တာ ဆိုလ်ဂျာ | transliterated |
| White Wolf | ဝှိုက် ဝုလ်ဖ် | transliterated |
| Peggy Carter | ပက်ဂီ ကာတာ | sourced, one source [JD] |
| Captain Carter | ကပ္ပတိန် ကာတာ | follows Captain America and Peggy Carter |
| Sharon Carter | ရှဲရွန် ကာတာ | transliterated |
| Sam Wilson | ဆမ် ဝီလ်ဆင် | "Sam" sourced [GC]; surname transliterated |
| Falcon | ဖော်ကွန် | transliterated |
| Isaiah Bradley | အိုင်ဇေးယား ဘရက်ဒ်လီ | transliterated |
| John Walker | ဂျွန် ဝေါ်ကာ | transliterated |
| Helmut Zemo | ဟယ်လ်မွတ် ဇီမို | transliterated |
| Red Skull | ရက်ဒ် စကဲလ် | transliterated |
| Johann Schmidt | ယိုဟန် ရှမစ် | transliterated |
| Arnim Zola | အာနင်မ် ဇိုလာ | transliterated |
| Nomad | နိုမက်ဒ် | transliterated |

#### Thor and Asgard

| English | Myanmar | Note |
|---|---|---|
| Thor | သော် | sourced [JD] [W] |
| Loki | လိုကီ | sourced [W] [JD] [CO] [BS] |
| Odin | အိုဒင် | sourced [BS]; [W] writes အိုးဒင် |
| Frigga | ဖရစ်ဂါ | transliterated |
| Hela | ဟီလာ | sourced, one source [BS] |
| Heimdall | ဟိမ်းဒေါလ် | transliterated |
| Valkyrie | ဗယ်လ်ကီရီ | transliterated |
| Korg | ကော်ဂ် | transliterated |
| Jane Foster | ဂျိန်း ဖော်စတာ | transliterated |
| Darcy Lewis | ဒါစီ လူးဝစ် | transliterated |
| Erik Selvig | အဲရစ် ဆဲလ်ဗစ် | surname sourced, one source [CO] |
| Malekith | မာလီကစ်သ် | transliterated |
| Laufey | လောဖေး | transliterated |
| Gorr | ဂေါ် | transliterated |
| Grandmaster | ဂရင်းမာစတာ | transliterated |
| Beta Ray Bill | ဘေတာ ရေး ဘီလ် | transliterated |

#### Hulk and the Rosses

| English | Myanmar | Note |
|---|---|---|
| Bruce Banner | ဘရုစ် ဘန်နာ | transliterated |
| Hulk | ဟာ့ခ် | transliterated |
| Thaddeus Ross | သက်ဒီယပ်စ် ရော့စ် | "Ross" sourced, one source [GC]; first name transliterated |
| General Ross | ဗိုလ်ချုပ် ရော့စ် | translated rank |
| Red Hulk | ရက်ဒ် ဟာ့ခ် | transliterated |
| Betty Ross | ဘက်တီ ရော့စ် | transliterated |
| Emil Blonsky | အယ်မီလ် ဘလွန်စကီ | transliterated |
| Abomination | အဘော်မီနေးရှင်း | transliterated |
| Samuel Sterns | ဆမ်မြူရယ် စတန်းစ် | transliterated |
| Leader | လီဒါ | transliterated |
| Jennifer Walters | ဂျန်နီဖာ ဝေါ်လ်တာစ် | transliterated |
| She-Hulk | ရှီးဟာ့ခ် | transliterated |
| Skaar | စကား | transliterated |

#### Widows and Hawkeyes

| English | Myanmar | Note |
|---|---|---|
| Natasha Romanoff | နတာရှာ ရိုမာနော့ဖ် | transliterated |
| Black Widow | ဘလက် ဝီဒိုး | transliterated |
| Yelena Belova | ယယ်လီနာ ဘယ်လိုဗာ | transliterated |
| Alexei Shostakov | အလက်ဇေး ရှော့စတာကော့ဖ် | transliterated |
| Red Guardian | ရက်ဒ် ဂါဒီယန် | transliterated |
| Melina Vostokoff | မယ်လီနာ ဗော့စတိုကော့ဖ် | transliterated |
| Dreykov | ဒရေးကော့ဖ် | transliterated |
| Antonia Dreykov | အန်တိုနီယာ ဒရေးကော့ဖ် | transliterated |
| Taskmaster | တာ့စ်ခ်မာစတာ | transliterated |
| Clint Barton | ကလင့် ဘာတန် | transliterated |
| Hawkeye | ဟော့ခ်အိုင်း | transliterated |
| Ronin | ရိုနင် | transliterated |
| Kate Bishop | ကိတ် ဘစ်ရှော့ပ် | transliterated |
| Maya Lopez | မာယာ လိုပက်ဇ် | transliterated |
| Echo | အက်ခို | transliterated |

#### S.H.I.E.L.D. and government

| English | Myanmar | Note |
|---|---|---|
| Nick Fury | နစ် ဖြူရီ | sourced, one source [CO] |
| Phil Coulson | ဖီလ် ကိုးလ်ဆင် | transliterated |
| Maria Hill | မာရီယာ ဟီးလ် | transliterated |
| Jasper Sitwell | ဂျက်စပါ ဆစ်ဝဲလ် | transliterated |
| Everett Ross | အဲဗရက် ရော့စ် | transliterated |
| Valentina Allegra de Fontaine | ဗယ်လင်တီနာ အယ်လီဂရာ ဒီ ဖွန်တိန်း | transliterated; short form ဗယ်လင်တီနာ |
| Jimmy Woo | ဂျင်မီ ဝူး | transliterated |
| Sokovia Accords | ဆိုကိုဗီးယား သဘောတူစာချုပ် | "Sokovia" sourced [BS]; rest translated |

#### Wanda and Vision

| English | Myanmar | Note |
|---|---|---|
| Wanda Maximoff | ဝမ်းဒါ မက်ဇီမော့ဖ် | first name sourced, one source [W]; surname transliterated ([W] writes မက်ဇီအော့ဖ်) |
| Scarlet Witch | စကာလတ် ဝစ်ချ် | transliterated; [W] translates it as ကြက်သွေးရောင် စုန်းမ, which we don't use |
| Pietro Maximoff | ပီယက်ထရို မက်ဇီမော့ဖ် | transliterated |
| Vision | ဗစ်ရှင်း | transliterated |
| White Vision | ဝှိုက် ဗစ်ရှင်း | transliterated |
| Billy Maximoff | ဘီလီ မက်ဇီမော့ဖ် | transliterated |
| Tommy Maximoff | တော်မီ မက်ဇီမော့ဖ် | transliterated |
| Agatha Harkness | အဂါသာ ဟာ့ခ်နက်စ် | transliterated |
| Agnes | အက်ဂ်နက်စ် | transliterated |
| Monica Rambeau | မော်နီကာ ရမ်ဘို | transliterated |
| Ultron | အာလ်ထရွန် | transliterated |

#### Mystic arts

| English | Myanmar | Note |
|---|---|---|
| Stephen Strange | စတီဖင် စထရိန့်ချ် | surname sourced [W] [CM] |
| Doctor Strange | ဒေါက်တာ စထရိန့်ချ် | sourced [W] [CM] |
| Strange Supreme | စထရိန့်ချ် ဆူပရင်း | transliterated |
| Wong | ဝေါင်း | sourced, one source [W] |
| Karl Mordo | ကားလ် မော်ဒို | sourced, one source [W] |
| Ancient One | အိန်းရှင့် ဝမ်း | transliterated |
| Christine Palmer | ခရစ္စတင်း ပါလ်မာ | sourced, one source [W] |
| America Chavez | အမေရိကာ ချားဗက်ဇ် | sourced, one source [W] |
| Kaecilius | ကေစီလီယပ်စ် | transliterated |
| Dormammu | ဒေါ်မာမူ | transliterated |
| Clea | ကလီယာ | transliterated |

#### Spider-Man's world

| English | Myanmar | Note |
|---|---|---|
| Peter Parker | ပီတာ ပါကာ | sourced [DVB] [MC] |
| Spider-Man | စပိုင်ဒါမန်း | sourced [BBC] [GC]; plural "Spider-Men" is စပိုင်ဒါမန်းတွေ |
| MJ | အမ်ဂျေ | sourced, one source [DVB] |
| Ned Leeds | နက်ဒ် လီးဒ်စ် | transliterated |
| Aunt May | အန်တီ မေ | transliterated |
| Adrian Toomes | အေဒရီယန် တူးမ်စ် | transliterated |
| Vulture | ဗာလ်ချာ | transliterated |
| Quentin Beck | ကွင်တင် ဘက်ခ် | transliterated |
| Mysterio | မစ်စတီးရီယို | transliterated |
| Norman Osborn | နော်မန် အော့စ်ဘွန်း | transliterated |
| J. Jonah Jameson | ဂျေ ဂျိုးနား ဂျိမ်းဆင် | transliterated |
| Mac Gargan | မက်ခ် ဂါဂန် | transliterated |

#### Wakanda and Talokan

| English | Myanmar | Note |
|---|---|---|
| T'Challa | တီချာလာ | transliterated |
| Black Panther | ဘလက် ပန်သာ | transliterated |
| Shuri | ရှူရီ | transliterated |
| T'Chaka | တီချာကာ | transliterated |
| Okoye | အိုကိုယေး | transliterated |
| Nakia | နာကီယာ | transliterated |
| Erik Killmonger | အဲရစ် ကီးလ်မွန်ဂါ | transliterated |
| N'Jobu | အန်ဂျိုဘူ | transliterated |
| Ulysses Klaue | ယူလစ်ဆီး ကလော | transliterated |
| Toussaint | တူးဆိန့် | transliterated |
| Namor | နေမော် | transliterated |

#### Ant-Man and the Quantum Realm

| English | Myanmar | Note |
|---|---|---|
| Scott Lang | စကော့တ် လန်း | sourced, one source [JD] |
| Ant-Man | အန့်မန်း | transliterated |
| Hope van Dyne | ဟုပ် ဗန် ဒိုင်း | transliterated |
| Wasp | ဝပ်စ် | transliterated |
| Hank Pym | ဟန့်ခ် ပင်မ် | transliterated |
| Janet van Dyne | ဂျန်နက် ဗန် ဒိုင်း | transliterated |
| Cassie Lang | ကက်ဆီ လန်း | transliterated |
| Luis | လူးဝစ် | transliterated |
| Darren Cross | ဒါရင် ခရော့စ် | transliterated |
| Yellowjacket | ယယ်လိုဂျက်ကက် | transliterated |
| Ava Starr | အေဗာ စတား | transliterated |
| Ghost | ဂိုစ့် | transliterated |
| Bill Foster | ဘီလ် ဖော်စတာ | transliterated |
| Kang | ကန်း | transliterated |
| Kang the Conqueror | အောင်နိုင်သူ ကန်း | "the Conqueror" translated |

#### Loki and the TVA

| English | Myanmar | Note |
|---|---|---|
| Mobius | မိုဘီယပ်စ် | transliterated |
| Sylvie | ဆယ်လ်ဗီ | transliterated |
| He Who Remains | ကျန်ရစ်သူ | translated: a description, not a personal name |
| Victor Timely | ဗစ်တာ တိုင်မ်လီ | transliterated |
| Ouroboros "O.B." | အူရိုဘော်ရော့စ် | transliterated; "O.B." stays as O.B. |
| Miss Minutes | မစ် မင်နစ်စ် | transliterated |

#### Guardians of the Galaxy and space

| English | Myanmar | Note |
|---|---|---|
| Peter Quill | ပီတာ ကွီးလ် | transliterated |
| Star-Lord | စတားလော့ဒ် | transliterated |
| Gamora | ဂါမိုရာ | transliterated |
| Drax | ဒရက်စ် | transliterated |
| Rocket | ရော့ကက် | transliterated |
| Groot | ဂရုတ် | transliterated |
| Mantis | မန်တစ်စ် | transliterated |
| Nebula | နက်ဗျူလာ | transliterated |
| Yondu | ယွန်ဒူ | transliterated |
| Kraglin | ကရက်ဂ်လင် | transliterated |
| Ego | အီဂို | transliterated |
| Ayesha | အိုင်ရှာ | transliterated |
| Adam Warlock | အဒမ် ဝေါ်လော့ခ် | transliterated |
| High Evolutionary | ဟိုင်း အီဗိုလျူးရှင်နရီ | transliterated |
| Cosmo | ကော့စ်မို | transliterated |
| Lylla | လိုင်လာ | transliterated |
| Ronan | ရိုနန် | transliterated |
| Thanos | သာနို့စ် | transliterated |
| The Other | အစေခံ | described by role, not a name: "the master's servant" (owner, 19 Dec 2026) |
| Collector | ကော်လက်တာ | transliterated |
| Howard the Duck | ဟောဝပ် ဒ ဒပ်ခ် | transliterated |

#### Captain Marvel and the Kree and Skrull war

| English | Myanmar | Note |
|---|---|---|
| Carol Danvers | ကယ်ရယ် ဒန်ဗားစ် | transliterated |
| Captain Marvel | ကပ္ပတိန် မာဗယ် | sourced [YY] [W] |
| Maria Rambeau | မာရီယာ ရမ်ဘို | transliterated |
| Binary | ဘိုင်နရီ | transliterated |
| Goose | ဂူးစ် | transliterated |
| Mar-Vell | မာဗဲလ် | transliterated |
| Yon-Rogg | ယွန်ရော့ဂ် | transliterated |
| Talos | တာလော့စ် | transliterated |
| G'iah | ဂီယာ | transliterated |
| Gravik | ဂရာဗစ် | transliterated |
| Dar-Benn | ဒါဘန် | transliterated |
| Kamala Khan | ကမလာ ခန်း | transliterated |
| Ms. Marvel | မစ် မာဗယ် | transliterated |

#### Shang-Chi and the Ten Rings

| English | Myanmar | Note |
|---|---|---|
| Shang-Chi | ရှန်းချီ | transliterated; [W] uses ဆန့်ချီ in its film-title translation, which we don't use |
| Wenwu | ဝမ်ဝူ | transliterated |
| Xialing | ရှာလင် | transliterated |
| Katy | ကေတီ | transliterated |
| Trevor Slattery | ထရဲဗာ စလက်တာရီ | transliterated |
| Mandarin | မန်ဒရင်း | transliterated |

#### Eternals and cosmic beings

| English | Myanmar | Note |
|---|---|---|
| Sersi | ဆာစီ | transliterated |
| Ajak | အေဂျက် | transliterated |
| Kingo | ကင်းဂို | transliterated |
| Sprite | စပရိုက် | transliterated |
| Arishem | အာရီရှမ် | transliterated |
| Tiamut | တီယာမက် | sourced, one source [GC] |
| Eros | အီးရော့စ် | transliterated |
| Pip the Troll | ပစ် | transliterated |
| Dane Whitman | ဒိန်း ဝစ်မန် | transliterated |
| Uatu | ဝါထူ | transliterated |
| Watcher | ဝေါ့ချာ | transliterated |
| Galactus | ဂလက်တပ်စ် | transliterated |
| Silver Surfer | ဆီလ်ဗာ ဆာဖာ | transliterated |
| Shalla-Bal | ရှာလာဘယ်လ် | transliterated |
| Mephisto | မက်ဖစ်စတို | transliterated |
| Zeus | ဇုစ် | transliterated |

#### Moon Knight and the monsters

| English | Myanmar | Note |
|---|---|---|
| Marc Spector | မာ့ခ် စပက်တာ | transliterated |
| Steven Grant | စတီဗင် ဂရန့် | transliterated |
| Moon Knight | မွန်း နိုက် | transliterated |
| Khonshu | ခွန်ရှူ | transliterated |
| Arthur Harrow | အာသာ ဟယ်ရို | transliterated |
| Layla El-Faouly | လေလာ | transliterated |
| Ammit | အမ်မစ် | transliterated |
| Jack Russell | ဂျက် ရပ်ဆဲလ် | transliterated |
| Werewolf by Night | ညဝံပုလွေလူ | translated |
| Elsa Bloodstone | အယ်လ်ဆာ ဘလပ်စတုန်း | transliterated |
| Man-Thing | မန်းသင်း | transliterated |
| Blade | ဘလိတ်ဒ် | transliterated |
| Kahhori | ကာဟိုရီ | transliterated |

#### Fantastic Four and Doom

| English | Myanmar | Note |
|---|---|---|
| Reed Richards | ရိဒ် ရစ်ချတ်စ် | sourced, one source [JD] |
| Sue Storm | ဆူး စတုမ်း | transliterated |
| Johnny Storm | ဂျော်နီ စတုမ်း | transliterated |
| Human Torch | ဟျူးမန်း တော့ချ် | transliterated |
| Ben Grimm | ဘန် ဂရင်မ် | transliterated |
| Franklin Richards | ဖရန့်ကလင် ရစ်ချတ်စ် | transliterated |
| H.E.R.B.I.E. | H.E.R.B.I.E. | keep English |
| Victor von Doom | ဗစ်တာ ဗွန် ဒူးမ် | transliterated |
| Doctor Doom | ဒေါက်တာ ဒူးမ် | transliterated; see Unsure in section 4 |

#### X-Men and Deadpool

| English | Myanmar | Note |
|---|---|---|
| Wade Wilson | ဝိတ်ဒ် ဝီလ်ဆင် | transliterated |
| Deadpool | ဒက်ပူးလ် | transliterated |
| Logan | လိုဂန် | transliterated |
| Wolverine | ဝူးဗာရင်း | transliterated |
| Cassandra Nova | ကဆန်ဒရာ နိုဗာ | transliterated |
| Charles Xavier | ချားလ်စ် ဇေးဗီယာ | transliterated |
| Professor X | ပရော်ဖက်ဆာ X | transliterated; the X stays a Latin letter |
| Magneto | မက်ဂနီတို | transliterated |
| Cyclops | ဆိုက်ကလော့ပ်စ် | transliterated |
| Jean Grey | ဂျင်း ဂရေး | transliterated |
| Storm | စတုမ်း | transliterated |
| Beast | ဘီးစ် | transliterated |
| Nightcrawler | နိုက်ခရော်လာ | transliterated |
| Mystique | မစ်စတိခ် | transliterated |

#### Thunderbolts and the New Avengers

| English | Myanmar | Note |
|---|---|---|
| Bob Reynolds | ဘော့ဘ် ရေနိုးလ်ဒ်စ် | transliterated |
| Sentry | ဆင်ထရီ | transliterated |
| Void (the villain) | ဗွိုက်ဒ် | transliterated; same word as the place in 2.2 |
| Simon Williams | ဆိုင်မွန် ဝီလျံစ် | transliterated |
| Wonder Man | ဝန်ဒါမန်း | transliterated |
| Jocasta | ဂျိုကက်စတာ | transliterated |

#### Daredevil and Hell's Kitchen

| English | Myanmar | Note |
|---|---|---|
| Matt Murdock | မတ် မာ့ဒေါက် | transliterated |
| Daredevil | ဒဲယားဒဲဗယ်လ် | transliterated |
| Wilson Fisk | ဝီလ်ဆင် ဖစ်စ်ခ် | transliterated |
| Kingpin | ကင်းပင် | transliterated |
| Mayor Fisk | မြို့တော်ဝန် ဖစ်စ်ခ် | translated title |
| Vanessa Fisk | ဗနက်ဆာ ဖစ်စ်ခ် | transliterated |
| Foggy Nelson | ဖော့ဂီ နယ်လ်ဆင် | transliterated |
| Karen Page | ကာရင် ပေ့ချ် | transliterated |
| Elektra | အီလက်ထရာ | transliterated |
| Stick | စတစ်ခ် | transliterated |
| Benjamin "Dex" Poindexter | ဘန်ဂျမင် "ဒက်စ်" ပွိုင်ဒက်စတာ | transliterated; short form ဒက်စ် |
| Bullseye | ဘူးလ်ဇ်အိုင်း | transliterated |
| Frank Castle | ဖရန့်ခ် ကာဆယ်လ် | transliterated |
| Punisher | ပန်နစ်ရှာ | transliterated |
| Billy Russo | ဘီလီ ရုစို | transliterated |
| Jigsaw | ဂျစ်ဆော | transliterated |
| Dinah Madani | ဒိုင်နာ မာဒါနီ | transliterated |
| Sister Maggie | စစ္စတာ မက်ဂီ | transliterated |
| Muse | မြူးစ် | transliterated |
| White Tiger | ဝှိုက် တိုက်ဂါ | transliterated |
| Ma Gnucci | မာ နူချီ | transliterated |

#### Jessica Jones, Luke Cage, Iron Fist

| English | Myanmar | Note |
|---|---|---|
| Jessica Jones | ဂျက်ဆီကာ ဂျုံးစ် | transliterated |
| Trish Walker | ထရစ်ရှ် ဝေါ်ကာ | transliterated |
| Kilgrave | ကီလ်ဂရေ့ဗ် | transliterated |
| Jeri Hogarth | ဂျယ်ရီ ဟိုဂါသ် | transliterated |
| Malcolm | မဲလ်ကမ် | transliterated |
| Luke Cage | လုခ် ကေ့ချ် | transliterated |
| Claire Temple | ကလဲယား တမ်ပယ်လ် | transliterated |
| Misty Knight | မစ္စတီ နိုက် | transliterated |
| Cottonmouth | ကော့တန်မောက်သ် | transliterated |
| Mariah Dillard | မာရိုင်ယာ ဒီလာ့ဒ် | transliterated |
| Diamondback | ဒိုင်ယမွန်ဘက် | transliterated |
| Bushmaster | ဘုရှ်မာစတာ | transliterated |
| Shades | ရှိတ်ဒ်စ် | transliterated |
| Danny Rand | ဒန်နီ ရန်း | transliterated |
| Iron Fist | အိုင်ယွန် ဖစ်စ် | transliterated |
| Colleen Wing | ကော်လင်း ဝင်း | transliterated |
| Davos | ဒါဗို့စ် | transliterated |
| Joy Meachum | ဂျွိုင် မီချမ် | transliterated |
| Bakuto | ဘာကူတို | transliterated |
| Alexandra | အလက်ဇန်ဒရာ | transliterated |

#### Real people named in eggs

| English | Myanmar | Note |
|---|---|---|
| Stan Lee | စတန် လီ | transliterated |
| Jack Kirby | ဂျက် ကားဘီ | transliterated |
| Kevin Feige | ကယ်ဗင် ဖိုက်ဂီ | transliterated; [W] writes ကယ်ဗင် ဖိတ်ဂ် |
| Robert Downey Jr. | ရောဘတ် ဒေါင်းနီ ဂျူနီယာ | sourced [W]; [JD] writes ဒေါင်းနေး |
| Chris Evans | ခရစ် အီဗန်စ် | sourced [JD] [EL] |
| Chris Hemsworth | ခရစ် ဟမ်းစ်ဝက်သ် | sourced, one source [JD] |
| Tom Hiddleston | တွမ် ဟစ်ဒယ်လ်စတန် | sourced, one source [JD] |
| Tom Holland | တွမ် ဟော်လန် | sourced, one source [DVB] |
| Zendaya | ဇန်ဒေးယား | [DVB] writes ဇန်ဒေးရား; we spell the y sound |
| Benedict Cumberbatch | ဘန်းနဒ္ဒစ် ကမ့်ဘာဘတ်ချ် | sourced, one source [W] |
| Elizabeth Olsen | အဲလစ်ဇဘက် အိုလ်စန် | sourced, one source [W] |
| Hayley Atwell | ဟေလီ အက်ဝဲလ် | sourced, one source [JD] |
| Paul Rudd | ပေါလ် ရဒ် | sourced, one source [JD] |
| Pedro Pascal | ပက်ဒရို ပါစကယ် | sourced, one source [JD] |
| Sam Raimi | ဆမ် ရိုင်မီ | sourced, one source [W] |
| Chadwick Boseman | ချက်ဒ်ဝစ် ဘို့စ်မန်း | transliterated |
| Samuel L. Jackson | ဆမ်မြူရယ် အယ်လ် ဂျက်ဆင် | transliterated |
| Don Cheadle | ဒွန် ချီးဒယ်လ် | transliterated |
| Terrence Howard | တယ်ရင့်စ် ဟောဝပ် | transliterated |
| Jonathan Majors | ဂျိုနသန် မေဂျာစ် | transliterated |
| Russo brothers (Joe and Anthony Russo) | ရူဆို ညီအစ်ကို (ဂျိုး နဲ့ အန်သိုနီ ရူဆို) | transliterated |
| Bruce Campbell | ဘရုစ် ကမ်းဘဲလ် | transliterated |
| Kevin Bacon | ကယ်ဗင် ဘေကွန် | transliterated |
| Garth Ennis | ဂါသ် အဲနစ် | transliterated |

### 2.2 Places

| English | Myanmar | Note |
|---|---|---|
| Earth | ကမ္ဘာ | translated |
| Earth-616 | ကမ္ဘာ-၆၁၆ | translated; Myanmar digits |
| Earth-828 | ကမ္ဘာ-၈၂၈ | translated; Myanmar digits |
| Earth-838 | ကမ္ဘာ-၈၃၈ | translated; Myanmar digits |
| Earth-10005 | ကမ္ဘာ-၁၀၀၀၅ | translated; Myanmar digits |
| Wakanda | ဝါကန်ဒါ | sourced, one source [JD] |
| Talokan | တာလိုကန် | sourced, one source [JD] |
| Asgard | အက်စ်ဂတ် | transliterated; [BS] writes အက်စ်ဂါ့တ် |
| New Asgard | နယူး အက်စ်ဂတ် | transliterated |
| Nine Realms | နယ်မြေ ကိုးခု | translated |
| Jotunheim | ယိုတွန်ဟိမ်း | transliterated |
| Sakaar | ဆာကား | transliterated |
| Xandar | ဇန်ဒါ | transliterated |
| Knowhere | နိုးဝဲယား | transliterated |
| Vormir | ဗိုမီယာ | transliterated |
| Titan | တိုက်တန် | transliterated |
| Hala | ဟာလာ | transliterated |
| Latveria | လတ်ဗီးရီးယား | transliterated |
| Sokovia | ဆိုကိုဗီးယား | sourced, one source [BS] |
| Madripoor | မက်ဒရီပူး | transliterated |
| Kamar-Taj | ကမားတာ့ဂျ် | transliterated |
| New York Sanctum | နယူးယောက် ဆန်တမ် | transliterated; "the Sanctum" alone is ဆန်တမ် |
| Dark Dimension | ဒါ့ခ် ဒိုင်မန်းရှင်း | transliterated |
| Ta Lo | တာလို | transliterated |
| K'un-Lun | ကွန်လွန် | transliterated |
| Westview | ဝက်စ်ဗျူး | transliterated |
| Battleworld | ဘက်တယ်လ်ဝေါလ်ဒ် | transliterated |
| Celestial Island | ဆယ်လက်စ်တီရယ် ကျွန်း | transliterated, "island" translated |
| the Void | ဗွိုက်ဒ် | transliterated |
| End of Time | အချိန်ရဲ့ အဆုံး | translated |
| Witches' Road | စုန်းမတွေရဲ့ လမ်း | translated |
| Quantum Realm | ကွမ်တမ် နယ်မြေ | "Quantum" transliterated, "Realm" translated |
| Raft | ရက်ဖ် | transliterated; the prison |
| Seagate Prison | ဆီးဂိတ် ထောင် | transliterated, "prison" translated |
| New York | နယူးယောက် | standard Myanmar spelling |
| Battle of New York | နယူးယောက် တိုက်ပွဲ | translated |
| Hell's Kitchen | ဟဲလ်စ် ကစ်ချင် | transliterated |
| Harlem | ဟာလမ် | transliterated |
| Harlem's Paradise | ဟာလမ်စ် ပါရာဒိုက်စ် | transliterated; the club |
| Queens | ကွင်းစ် | transliterated |
| Red Hook | ရက်ဒ် ဟုခ် | transliterated |
| Little Sicily | လစ်တယ်လ် စစ်စလီ | transliterated |
| Stark Tower | စတာ့ခ် တာဝါ | transliterated |
| Avengers Tower | အဗင်ဂျားစ် တာဝါ | transliterated |
| Stark Expo | စတာ့ခ် အက်စ်ပို | transliterated |
| Afghanistan | အာဖဂန်နစ္စတန် | standard Myanmar spelling |
| New Mexico | နယူးမက္ကဆီကို | standard Myanmar spelling |
| London | လန်ဒန် | standard Myanmar spelling |
| Norway | နော်ဝေ | standard Myanmar spelling |
| Siberia | ဆိုက်ဘေးရီးယား | standard Myanmar spelling |
| Budapest | ဘူဒါပက်စ် | standard Myanmar spelling |
| Egypt | အီဂျစ် | standard Myanmar spelling |
| Hollywood | ဟောလီးဝုဒ် | sourced [BBC] |

### 2.3 Teams and groups

| English | Myanmar | Note |
|---|---|---|
| Avengers | အဗင်ဂျားစ် | transliterated; [W] writes အဗန်းဂျားစ်. Inside a title it stays English: Avengers: Endgame |
| an Avenger (one member) | အဗင်ဂျားစ် အဖွဲ့ဝင် | translated |
| Avengers Initiative | အဗင်ဂျားစ် အစီအစဉ် | "Initiative" translated |
| New Avengers | နယူး အဗင်ဂျားစ် | transliterated |
| Young Avengers | ယန်း အဗင်ဂျားစ် | transliterated |
| X-Men | X-Men | keep English [JD] |
| Fantastic Four | Fantastic Four | keep English [JD] |
| S.H.I.E.L.D. | S.H.I.E.L.D. | keep English [CO] |
| TVA (Time Variance Authority) | TVA | keep English |
| MCU | MCU | keep English |
| Hydra | ဟိုက်ဒရာ | transliterated |
| Ten Rings (the group) | တန်ရင်းစ် အဖွဲ့ | transliterated; for the ten rings as objects see 2.4 |
| Dora Milaje | ဒိုရာ မီလာဂျေး | transliterated |
| Jabari | ဂျာဘာရီ | transliterated |
| Guardians of the Galaxy | ဂါဒီယန်းစ် အော့ဖ် ဒ ဂလက်ဆီ | transliterated; short form ဂါဒီယန်းစ် |
| Ravagers | ရက်ဗေဂျာစ် | transliterated |
| Nova Corps | နိုဗာ ကော့ပ်စ် | transliterated |
| Kree | ကရီး | transliterated |
| Skrulls | စကရူးလ်တွေ | transliterated; one Skrull is စကရူးလ် |
| Chitauri | ချီတောရီ | sourced, one source [CO] |
| Frost Giants | ဖရော့စ် ဂျိုင်းယန့်တွေ | transliterated |
| Dark Elves | ဒါ့ခ် အယ်လ်ဖ်တွေ | transliterated |
| Eternals | အီတာနယ်လ်စ် | transliterated |
| Deviants | ဒီဗီယန့်တွေ | transliterated |
| Celestials | ဆယ်လက်စ်တီရယ်တွေ | transliterated; one is ဆယ်လက်စ်တီရယ် |
| Watchers | ဝေါ့ချာတွေ | transliterated |
| mutants | မြူတန့်တွေ | sourced, one source [JD] |
| Inhumans | အင်ဟျူးမန်းတွေ | transliterated |
| Illuminati | အီလူမီနာတီ | transliterated |
| Thunderbolts | သန်ဒါဘို့လ်တ်စ် | transliterated; the film title stays English |
| Defenders | ဒီဖန်ဒါစ် | transliterated; the series title stays English |
| The Hand | ဟန်း ဂိုဏ်း | transliterated, "group" translated |
| Red Room | ရက်ဒ် ရွမ်း | transliterated |
| Damage Control | ဒမေ့ချ် ကွန်ထရိုး | transliterated |
| Flag Smashers | ဖလက်ဂ် စမက်ရှာစ် | transliterated |
| Tracksuit Mafia | ထရက်ဆုတ် မာဖီးယား | transliterated |
| Council of Kangs | ကန်း ကောင်စီ | transliterated |
| World Security Council | ကမ္ဘာ့ လုံခြုံရေး ကောင်စီ | translated |
| Anti-Vigilante Task Force | ဗီဂျီလန်တီ နှိမ်နင်းရေး အထူးအဖွဲ့ | translated |
| Stark Industries | စတာ့ခ် အင်ဒပ်စထရီ | transliterated |
| Hammer Industries | ဟမ်မာ အင်ဒပ်စထရီ | transliterated |
| Oscorp | အော့စ်ကော့ပ် | transliterated |
| Roxxon | ရော့ဆွန် | transliterated |
| IGH | IGH | keep English |
| CIA, FBI | CIA, FBI | keep English |
| Marvel | မာဗယ် | sourced [W] [YY] |
| Marvel Studios | မာဗယ် စတူဒီယို | sourced, one source [W] |
| Marvel Comics | မာဗယ် ရုပ်ပြ | "comics" translated [W] |
| Disney | ဒစ္စနေး | [W] writes ဒစ္စနေ, [BBC] writes ဒစ္စနီ; we pick ဒစ္စနေး |
| Netflix | နက်ဖလစ် | sourced, one source [W] |

### 2.4 Objects

| English | Myanmar | Note |
|---|---|---|
| Infinity Stones | အင်ဖင်နတီ ကျောက်တွေ | "Infinity" transliterated, "stones" translated |
| Infinity Stone (one) | အင်ဖင်နတီ ကျောက် | as above |
| Space Stone | အာကာသ ကျောက် | translated |
| Mind Stone | စိတ် ကျောက် | translated |
| Reality Stone | အဖြစ်မှန် ကျောက် | translated |
| Power Stone | စွမ်းအား ကျောက် | translated |
| Time Stone | အချိန် ကျောက် | translated |
| Soul Stone | ဝိညာဉ် ကျောက် | translated |
| Infinity Gauntlet | အင်ဖင်နတီ လက်အိတ် | "gauntlet" translated |
| Tesseract | တက်ဆရက် | sourced, one source [CO] |
| Aether | အီသာ | transliterated |
| Mjolnir | မျော်နီယာ | transliterated |
| Stormbreaker | စတုံဘရိတ်ကာ | transliterated |
| arc reactor | အာ့ခ် ရီအက်တာ | transliterated |
| Captain America's shield | ကပ္ပတိန် အမေရိကရဲ့ ဒိုင်း | "shield" translated [EL] |
| vibranium | ဗိုက်ဘရေနီယမ် | transliterated |
| super-soldier serum | စူပါစစ်သား ဆေးရည် | sourced, one source [GC] |
| Pym Particles | ပင်မ် အမှုန်တွေ | "Pym" transliterated, "particles" translated |
| Extremis | အက်စ်ထရီးမစ် | transliterated |
| Darkhold | ဒါ့ခ်ဟိုးလ်ဒ် | transliterated |
| Eye of Agamotto | အဂါမော့တိုရဲ့ မျက်လုံး | "Agamotto" transliterated, rest translated |
| ten rings (the objects) | လက်ကောက် ဆယ်ကွင်း | translated [W] |
| Ebony Blade | အက်ဘနီ ဘလိတ်ဒ် | transliterated |
| Bloodstone | ဘလပ်စတုန်း | transliterated |
| Odinforce | အိုဒင်ဖို့စ် | transliterated |
| World Heart | ကမ္ဘာ့ နှလုံး | translated |
| Temporal Loom | အချိန် ယက်ကန်းစင် | translated |
| Time Ripper | အချိန် ဆုတ်ဖြဲစက် | translated |
| Mark II (and other suit numbers) | Mark II | keep English |
| Iron Man suit | အိုင်ယွန်မန်း ဝတ်စုံ | "suit" translated |
| symbiote | ဆင်ဘိုင်အုတ် | transliterated |

### 2.5 Concepts

| English | Myanmar | Note |
|---|---|---|
| universe | စကြဝဠာ | sourced [JD] [W] |
| multiverse | မာလ်တီဗာ့စ် | transliterated. Explain it once per recap or chapter if it's new: စကြဝဠာ အများကြီး ရှိနေတဲ့ မာလ်တီဗာ့စ် (multiverse) |
| timeline | အချိန်မျဉ်း | sourced, one source [JD] |
| Sacred Timeline | မြင့်မြတ်သော အချိန်မျဉ်း | translated |
| branch (a timeline branch) | အချိန်မျဉ်း အခွဲ | translated |
| variant | မူကွဲ | translated: "a Loki variant" is လိုကီ မူကွဲ တစ်ယောက် |
| incursion | စကြဝဠာချင်း တိုက်မိမှု | translated, follows [JD] "စကြဝဠာချင်း တိုက်မိစေတဲ့" |
| the Snap | လက်ဖျောက်တီးမှု | translated |
| the Blip | ဘလစ် | transliterated. Explain it once per recap or chapter: လူတစ်ဝက် ငါးနှစ်ကြာ ပျောက်သွားခဲ့တဲ့ ဘလစ် (the Blip) |
| time travel | အချိန်ခရီး | translated |
| superhero | စူပါဟီးရိုး | sourced [JD] [W] |
| hero | ဟီးရိုး | follows စူပါဟီးရိုး |
| villain | ဗီလိန် | sourced [JD] [GC] |
| vigilante | ဗီဂျီလန်တီ | transliterated |
| film | ဇာတ်ကား | sourced [BBC] [DVB] |
| series | ဇာတ်လမ်းတွဲ | sourced [W] [GC] |
| season | ရာသီ | translated: ရာသီ ၂ |
| episode | အပိုင်း | translated: အပိုင်း ၅ |
| short film | ရုပ်ရှင်တို | translated |
| comics | ရုပ်ပြ | sourced [W] |
| director | ဒါရိုက်တာ | sourced [W] [EL] |
| actor | သရုပ်ဆောင် | sourced [W] [DVB] |
| post-credits scene | post-credits ဇာတ်ကွက် | "post-credits" keep English [YT]; "scene" is ဇာတ်ကွက် |
| mid-credits scene | mid-credits ဇာတ်ကွက် | as above |
| easter egg | easter egg | keep English [YT] |
| cameo | ကင်မီယို | sourced, one source [RMC]; [YT] keeps "Cameo" in English |
| spoiler | spoiler | keep English [JD] |
| Infinity Saga | Infinity Saga | keep English; it's Marvel's name for a group of titles |
| Multiverse Saga | Multiverse Saga | keep English, as above |
| saga | ဆာဂါ | transliterated; for running text such as "the next saga" |
| Phase | Phase | keep English with Myanmar digits: Phase ၄ |

### 2.6 Story tab saga label

| English | Myanmar | Note |
|---|---|---|
| What's next | နောက်ထပ် လာမယ့်ဟာတွေ | translated; the third saga label in `data/story.js` |

### 2.7 Easter egg kinds and Disputed

The `kind` value stays in English in the data. Use these labels wherever a kind is shown or written in Myanmar.

| English | Myanmar | Note |
|---|---|---|
| Cameo | ကင်မီယို | sourced, one source [RMC] |
| Comics | ရုပ်ပြ | translated [W] |
| Foreshadowing | ကြိုတင် အရိပ်ပြ | translated |
| Callback | ပြန်ညွှန်း | translated |
| Behind the scenes | ရိုက်ကွင်း နောက်ကွယ် | translated; "ရိုက်ကွင်း" follows [YY] |
| Disputed | အငြင်းပွားဆဲ | translated; in a sentence: ဒီအချက်က အငြင်းပွားဆဲပါ |

## 3. Sources

Myanmar fan writing lives mostly on Facebook and Telegram, which search engines index badly. These are the pages where the spellings above were found (searched 19 Dec 2026).

| Code | Source |
|---|---|
| [W] | Myanmar Wikipedia: သံမဏိလူသား (ရုပ်ရှင်), အဗန်းဂျားစ် (ကာတွန်း), ရူးသွပ်မှု၏ အနန္တစကြဝဠာမျိုးစုံအတွင်းဝယ် ဒေါက်တာ စထရိန့်ချ်, ဘန်းနဒ္ဒစ် ကမ့်ဘာဘတ်ချ်, ရက်နရော့ခ်, လိုကီနတ်ဘုရား (https://my.wikipedia.org) |
| [JD] | Avengers Doomsday review in Myanmar, jdbkxnews.com, 16 Dec 2026 (https://www.jdbkxnews.com/movie-reference/avengers-doomsday-movie-review-robert-downey-jr/) |
| [YY] | Yoyarlay entertainment news, 2019 (https://yoyarlay.com/ck4k26g4/, https://yoyarlay.com/mpujxg4a/) |
| [GC] | Gold Channel Movies, Telegram, Captain America: Brave New World post (https://tg.me/goldchannelmoviesofficial/671) |
| [DVB] | DVB Burmese, Spider-Man box office, Aug 2026 (https://burmese.dvb.no/post/166005) |
| [BBC] | BBC News Myanmar, Spider-Man box office, Dec 2021 (https://www.bbc.com/burmese/world-59802891) |
| [BS] | burmesesubtitle.com, Thor: Ragnarok synopsis (https://burmesesubtitle.com/movies/thor-ragnarok/) |
| [CO] | Myanmar written corpus on Hugging Face, an Avengers synopsis (https://huggingface.co/datasets/freococo/myanmar-written-corpus) |
| [CM] | Charmy Movies, Burmese title of Doctor Strange in the Multiverse of Madness (https://movies.charmy.global/film/668719) |
| [MC] | mcmoviehub, Spider-Man: Brand New Day post, Jul 2026 (https://www.mcmoviehub.org/2026/07/blog-post_79.html) |
| [EL] | Eleven Media, Chris Evans article, Dec 2018 (https://news-eleven.com/article/59857) |
| [RMC] | Rainbow Movie Channel, Jailer 2 review (https://rmcmm.org/movies/jailer-2/) |
| [YT] | yoteshinmatesat blog, Ant-Man easter eggs, 2015, Zawgyi text (http://yoteshinmatesat.blogspot.com/2015/07/ant-man_25.html) |

## 4. Unsure

- Hulk: ဟာ့ခ် is our pick. Some Myanmar fans may write ဟတ်ခ်. No Myanmar source was found for either.
- Thanos: သာနို့စ် is our pick. Myanmar news pages found kept "Thanos" in English.
- Doctor Doom: [JD] writes ဒေါက်တာ ဒွန်း. We use ဒေါက်တာ ဒူးမ်, which is closer to the English sound. Only one source was found.
- Avengers: [W] writes အဗန်းဂျားစ်, but that article is a rough machine translation. Many Myanmar news pages keep "Avengers" in English.
- Iron Man, Scarlet Witch, Spider-Man: Myanmar Wikipedia translates them (သံမဏိလူသား, ကြက်သွေးရောင် စုန်းမ, ပင့်ကူလူသား). Fan pages transliterate them or keep the English. We transliterate.
- Mjolnir: [YY] writes မယော်နာ, which doesn't match the sound. We use မျော်နီယာ.
- Wanda: [W] writes ဝမ်းဒါ. We keep it, but ဝန်ဒါ would also be read correctly.
- Many spellings marked "sourced" have only one Myanmar source. The project asks for two sources per fact.
