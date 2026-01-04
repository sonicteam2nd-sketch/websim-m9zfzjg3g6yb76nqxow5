const characters = [
  {
    id: 1,
    name: "C00lkidd",
    description: "A cheerful red kid who is 10 years old, loves playing video games and collecting action figures",
    skins: [
      {
        id: "default",
        name: "Default",
        description: "The standard appearance of C00lkidd."
      },
      {
        id: "cupcakes",
        name: "Cupcakes",
        description: "C00lkidd becomes a cannibal and throws a birthday party that the cake is made of flesh."
      },
      {
        id: "yourself",
        name: "Yourself",
        description: "Transform this character into yourself with your username and profile image."
      }
    ]
  },
  {
    id: 2,
    name: "007n7",
    description: "A hacker who retired to adopt and raise C00lkidd"
  },
  {
    id: 3,
    name: "Noob",
    description: "A cheerful guy that always comforts everyone and has Guest 666 as a friend"
  },
  {
    id: 4,
    name: "Guest 666",
    description: "A guy who wears a black jacket with a cap, lives in Robloxia and is best friends with Noob"
  },
  {
    id: 5,
    name: "Two Time",
    description: "A non-binary person who believes in a cult named 'Spawn', they wear a dark blue hoodie with a star emblem and have a romantic relationship with Azure"
  },
  {
    id: 6,
    name: "Azure",
    description: "A person who wears a wizard hat and a sweater, in a romantic relationship with Two Time, and shares their interest in mystical phenomena",
    skins: [
      {
        id: "default",
        name: "Default",
        description: "The standard appearance of Azure."
      },
      {
        id: "yourself",
        name: "Yourself",
        description: "Transform this character into yourself with your username and profile image."
      }
    ]
  },
  {
    id: 7,
    name: "Guest 1337",
    description: "A guest soldier in the war between the guests and the bacons, has a wife named Daisy and a daughter named Charlotte"
  },
  {
    id: 8,
    name: "Shedletsky",
    description: "A former Roblox admin who is still active to this day but is retired now"
  },
  {
    id: 9,
    name: "Builderman",
    description: "The founder of Roblox"
  },
  {
    id: 10,
    name: "Dusekkar",
    description: "Also a Roblox employee"
  },
  {
    id: 11,
    name: "TAPH",
    description: "A mute demolitionist who used to blow up & destroy the houses of terminated users at the will of Builderman"
  },
  {
    id: 12,
    name: "Chance",
    description: "A gambler who wears a fedora and a tuxedo"
  },
  {
    id: 13,
    name: "Elliot",
    description: "A local pizza delivery man at Builder Brother's Pizza, he hates 007n7 because his son made a mess with the c00lgui when taking an order"
  },
  {
    id: 14,
    name: "Mafioso",
    description: "A mafia boss who wears a tuxedo and a fedora, not to be confused with Chance but he has yellow skin"
  },
  {
    id: 15,
    name: "Slasher",
    description: "Due to the risk of copyright infringement, We have changed Jason to avoid copyright.",
    skins: [
      {
        id: "default",
        name: "Default",
        description: "The standard appearance of Slasher."
      },
      {
        id: "h20delirious",
        name: "H20Delirious",
        description: "A guy in a blue jacket with a mask similar to slasher's."
      },
      {
        id: "slasher_afton",
        name: "Slasher Afton",
        description: "Slasher wearing the security guard outfit and having an axe instead of a machete, also white glowing right eye."
      },
      {
        id: "yourself",
        name: "Yourself",
        description: "Transform this character into yourself with your username and profile image."
      }
    ]
  },
  {
    id: 16,
    name: "John Doe",
    description: "A guy from Robloxia who has a girlfriend named Jane Doe"
  },
  {
    id: 17,
    name: "Jane Doe",
    description: "The girlfriend of John Doe"
  },
  {
    id: 18,
    name: "1X1X1X1 the Destroyer",
    description: "A malevolent entity originally created by Shedletsky as a prank account, but something went terribly wrong, and now it wields glitchy white and black swords to hunt and corrupt Robloxians",
    skins: [
      {
        id: "default",
        name: "Default",
        description: "The standard appearance of 1X1X1X1 the Destroyer."
      },
      {
        id: "timeless",
        name: "Timeless",
        description: "1x1x1x1 if he was from 2009 and had the infamous smiley face from the april fool's 2012 hacking."
      },
      {
        id: "yourself",
        name: "Yourself",
        description: "Transform this character into yourself with your username and profile image."
      }
    ]
  },
  {
    id: 19,
    name: "Bluudud",
    description: "A blue 12-year-old kid who enjoys skateboarding, the child of 118o8"
  },
  {
    id: 20,
    name: "Pr3typriincess",
    description: "An 11-year-old pink sister who loves dancing, fashion, and organizing tea parties with her stuffed animals"
  },
  {
    id: 21,
    name: "Gubby",
    description: "Mafioso's pet bunny, a white bunny who follows his owner everywhere"
  },
  {
    id: 22,
    name: "Noli",
    description: "A mysterious Roblox entity that wears the Void Star hat and has a broken mask with glowing eyes"
  },
  {
    id: 23,
    name: "פרחים (Flowers)",
    description: "A tall all black figure from 2008 that can whistle causing ear bleeds and mimic player appearances, only says 'Do you hear the whistle?'"
  },
  {
    id: 24,
    name: "Guest 666 (Evil)",
    description: "The evil version of Guest 666 with a terrifying red face, horns, enlarged body parts, red glowing claws and a red aura"
  },
  {
    id: 25,
    name: "Jeff The Killer",
    description: "The infamous creepypasta character with a pale face, lidless eyes, and a carved smile"
  },
  {
    id: 26,
    name: "SalmanPetir1",
    description: "A guy with blue hair, angel horns, wings, and a black shirt with a blue t-shirt over it. Wears black pants, black shoes, and sometimes a white trenchcoat. Has a visor connected to his horns with a golden miniature Roblox logo. Can fly and control the story to his liking. He's the creator's Roblox account, hates pineapple on pizza, and has a busy yet calm personality."
  },
  {
    id: 33,
    name: "Job Application",
    description: "A lame sentient paper form that hunts anyone down to fill it out, and if a victim fully fills it out, it dies permanently for this episode. It is the 3rd most powerful character, just under the Spectre."
  },
  {
    id: 27,
    name: "Zombie King",
    description: "A special zombie that is the height of 4 Shedletskys. He can turn people he kills into his zombie minions, and is aggressive regardless of the game mode. His enormous size makes him slow but extremely dangerous."
  },
  {
    id: 28,
    name: "King",
    description: "A Robloxian controlling a giant mech resembling a moving castle, with the mech wielding a golden sword in its left hand and a giant mace as its right. The mech features castle tower pauldrons with cannons, a red banner, black exoskeleton, and gray joints with weld texture. King wears a red shirt with the SFOTH fire ring and crimson cat's-eye, a golden crown, and has the Sinister face."
  },
  {
    id: 29,
    name: "Doombringer",
    description: "A former super moderator of Roblox who has fallen from grace, acting with a false sense of justice. Wears a bucket hat helmet with holes forming an angry face outline, curved horns, upper torso armor with a bleeding 'DOOM' nametag, and a cloak. Has a glowing right eye, gloves, and chains wrapped around his body. Wields a large red Ban Hammer covered in spikes."
  },
  {
    id: 30,
    name: "The Spectre",
    description: "A mysterious glitchy black entity that appears only in Forsakened mode. It doesn't speak but is deadly and tortures its victims. The second most powerful character, only weaker than SalmanPetir1."
  },
  {
    id: 31,
    name: "226w6",
    description: "A non-binary parent of Pr3typriincess who wears stylish purple clothing with star patterns. They work as a digital artist and love creating immersive virtual reality experiences."
  },
  {
    id: 32,
    name: "118o8",
    description: "A mom who is Bluudud's parent, has a passion for extreme sports which she passed down to her son. She has cyan hair and loves coding Roblox games in her spare time."
  },
  {
    id: 34,
    name: "Rochas313",
    description: "A Portuguese guy who has poor English speaking and speaks Portuguese often. He is chill and has yellow skin, wears a white cap with the text 'roblox' on the right side, a green jacket with white shirt underneath, black jeans, and white shoes."
  },
  {
    id: 35,
    name: "Cappy0",
    description: "An energetic dude who has tan skin, wears a white shirt with buttons and a white right pocket, a white fedora hat with a black stripe, and black pants. He has a face like the epic face when happy or normal, but different expressions for other emotions."
  },
  {
    id: 36,
    name: "ALLGODFATHER",
    description: ""
  },
  {
    id: 37,
    name: "Veeronica",
    description: "An energetic female skateboarder with pink skin and a TV head whose screen shows her face with a pink background. She wears a classic Roblox cap, red hoodie, fingerless gloves, black pants, and kneepads. She has a cable tail and an energetic personality."
  },
  {
    id: 38,
    name: "Noseferatu",
    description: "A dark-skinned R6 humanoid reminiscent of standard vampire tropes, with reddened clawed hands, black hair tied into a high-up ponytail, and pitch triangular ears near the front of his head. They are dressed in a black suit with a red undercoat and collar, which is furthermore draped in a dark cloak. Finally, Noseferatu has black heeled boots and a dark red masquerade mask with red, luminescent eyeholes."
  },
  {
    id: 39,
    name: "Sundowner",
    description: "A mysterious figure associated with the phrase 'DO YOU HEAR THE WHISTLE', appearing as a dark red humanoid in a crouched posture against a black background."
  }
];

// Character transformations for Forsakened mode
const forsakenedCharacterTransformations = {
  18: { // 1X1X1X1
    name: "1X1X1X1 the Destroyer",
    description: "A malevolent entity wielding glitchy white and black swords who hunts and corrupts Robloxians"
  },
  15: { // Jason
    name: "Slasher",
    description: "Due to the risk of copyright infringement, We have changed Jason to avoid copyright."
  },
  1: { // C00lkidd
    name: "C00lkidd",
    description: "A red kid who is 10 years old who thinks 'tag' means killing people with his bare fists and that dead people are just sleeping"
  },
  19: { // Bluudud
    name: "Bluudud",
    description: "A blue 12-year-old who plays 'tag' by killing others, thinking dead people are just tired, the child of 118o8"
  },
  20: { // Pr3typriincess
    name: "Pr3typriincess",
    description: "An 11-year-old pink sister who joins her friends in deadly 'tag' games, believing the dead are just sleeping"
  },
  14: { // Mafioso
    name: "Mafioso the Merciless",
    description: "A ruthless mafia boss who kills without hesitation and can summon his loyal minions: Britalian (stone man with mafia glasses and sword), Made Man (yellow-skinned man with tuxedo, mafia glasses and sword), and Debt Collector (blue high-top fade hair with tuxedo and crowbar)"
  },
  3: { // Noob
    name: "Terrified Noob",
    description: "A once-cheerful guy who is now constantly trembling in fear, trying to survive in the corrupted world"
  },
  4: { // Guest 666
    name: "Possessed Guest 666",
    description: "Formerly a friendly guy, now possessed by his evil counterpart with occasional flashes of his original self fighting for control"
  },
  5: { // Two Time
    name: "Paranoid Two Time",
    description: "Once a cult believer, now a terrified non-binary survivor who believes the 'Spawn' cult predicted this corruption, desperately trying to find Azure"
  },
  6: { // Azure
    name: "Frantic Azure",
    description: "A monster with black skin and 4 black tentacles after being stabbed in the back by Two Time for apparently getting a 'second life'"
  },
  7: { // Guest 1337
    name: "Desperate Guest 1337",
    description: "A soldier frantically trying to protect his wife Daisy and daughter Charlotte from the horrors of the corrupted world"
  },
  16: { // John Doe
    name: "Corrupted John Doe",
    description: "A corrupted version of John Doe with a glitched black stabber left arm, glitched claws, and one glowing red corrupted eye"
  },
  2: { // 007n7
    name: "Terrified 007n7",
    description: "Once a skilled hacker and adoptive father of C00lkidd, now a panicked survivor being hunted by his own child in their twisted game of 'tag'"
  },
  31: { // 226w6
    name: "Terrified 226w6",
    description: "Once a creative and caring parent to Pr3typriincess, now desperately trying to escape their child who sees them as the perfect 'tag' target"
  },
  32: { // 118o8
    name: "Desperate 118o8",
    description: "Once an adventurous mother, now frantically trying to stop her son Bluudud from playing his deadly version of 'tag'"
  },
  34: { // Rochas313
    name: "Tree Monster Rochas313",
    description: "A horrifying half-tree monster whose body has been overtaken by corrupted mother nature. Bark and twisted branches protrude from his yellow skin, with glowing red eyes and vines that can grab victims. He speaks in distorted Portuguese while hunting aggressively."
  },
  5: { // Two Time
    name: "Paranoid Two Time",
    description: "Once a cult believer, now a terrified non-binary survivor who believes the 'Spawn' cult predicted this corruption, desperately trying to find Azure"
  },
  6: { // Azure
    name: "Frantic Azure",
    description: "A monster with black skin and 4 black tentacles after being stabbed in the back by Two Time for apparently getting a 'second life'"
  }
};

// Characters to hide in Forsakened mode
const forsakenedHiddenCharacters = [24]; // Guest 666 (Evil)

// Character type categorization
const characterTypes = {
  main: Array.from({length: 21}, (_, i) => i + 1).concat([31, 32, 34, 35, 37]),
  background: [22, 23, 24, 25, 27, 28, 29, 30, 21], // Moved Gubby to background
  fanmade: [26, 33]
};

// Character skins
const characterSkins = {
  16: [  // John Doe
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of John Doe."
    },
    {
      id: "annihilation",
      name: "Annihilation John Doe",
      description: "A red and black version of John Doe wearing a crown, representing his more powerful form."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  13: [  // Elliot
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Elliot, the pizza delivery man."
    },
    {
      id: "friend",
      name: "Friend Elliot",
      description: "A friendly version of Elliot with a blue cap, sleepy black eyes, blue ears, a blue scarf, blue shirt and pants, and an unzipped blue jacket."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  1: [  // C00lkidd
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of C00lkidd."
    },
    {
      id: "milestone1",
      name: "Milestone 1",
      description: "C00lkidd with devil horns and a devil tail, celebrating a special milestone."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  18: [  // 1X1X1X1
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of 1X1X1X1 the Destroyer."
    },
    {
      id: "betrayal",
      name: "Betrayal",
      description: "A gender fluid version of 1X1X1X1 with flowing white long hair who questions their original purpose."
    },
    {
      id: "oneeggs",
      name: "One Eggs",
      description: "A chef version of 1X1X1X1 wearing a tall white hat and apron, wielding a spatula instead of glitchy swords. Known for creating chaotic yet delicious dishes in the Roblox universe."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  15: [  // Jason Voorhees
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Jason Voorhees."
    },
    {
      id: "kevin",
      name: "Kevin",
      description: "A green furry with the epic face, purple limbs, and a pizza that causes him to hunt down anyone who touches it."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  7: [  // Guest 1337
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Guest 1337."
    },
    {
      id: "luisgamercool23",
      name: "luisgamercool 23",
      description: "A character with yellow hair, white skin, cool glasses, green jersey, Sonic t-shirt, and cyan long pants. Originates from the Roblox YouTuber Flamingo."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  10: [  // Dusekkar
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Dusekkar."
    },
    {
      id: "dumsekkah",
      name: "Dumsekkah",
      description: "A version of Dusekkar who wears his clothes backwards, has a vacant expression, and frequently walks into walls. He's so clueless he thinks the Roblox logo is a cheese wheel."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  8: [  // Shedletsky
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Shedletsky."
    },
    {
      id: "eggletsky",
      name: "Eggletsky",
      description: "An egg-shaped version of Shedletsky that still maintains his facial features and characteristic appearance, just in egg form."
    },
    {
      id: "yksteldehS",
      name: "yksteldehS",
      description: "The evil version of Shedletsky who wears a white shirt with text saying 'I ☠ fried chicken' and green shorts. Unlike regular Shedletsky, he eats cake instead of fried chicken."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  17: [  // Jane Doe
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Jane Doe."
    },
    {
      id: "depressed",
      name: "Depressed",
      description: "A desaturated version of Jane Doe wearing a dark pink hat and black jacket, constantly missing John Doe."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  14: [  // Mafioso
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Mafioso."
    },
    {
      id: "rework",
      name: "Rework",
      description: "A version of Mafioso with a much more detailed tuxedo and a more refined appearance."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  2: [  // 007n7
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of 007n7."
    },
    {
      id: "comicsans",
      name: "ComicSans",
      description: "007n7 transformed into Sans from Undertale - a laid-back skeleton with a love for bad puns and ketchup."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  3: [  // Noob
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Noob."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  4: [  // Guest 666
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Guest 666."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  5: [  // Two Time
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Two Time."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  6: [  // Azure
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Azure."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  9: [  // Builderman
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Builderman."
    },
    {
      id: "cats",
      name: "Cats",
      description: "A 2007-style Builderman who absolutely loves cats, wearing vintage Roblox gear with cat-themed accessories."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  11: [  // TAPH
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of TAPH."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  12: [  // Chance
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Chance."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  19: [  // Bluudud
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Bluudud."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  20: [  // Pr3typriincess
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Pr3typriincess."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  21: [  // Gubby
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Gubby."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  22: [  // Noli
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Noli."
    },
    {
      id: "yaai",
      name: "YAAI",
      description: "A glitchy virus-infected version of Noli that constantly repeats 'You are an idiot! Ha ha ha ha ha!' while their void star hat rapidly spins and flashes between red and black. Their broken mask now displays an unsettling grin that rapidly multiplies across their face."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  23: [  // פרחים (Flowers)
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of פרחים (Flowers)."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  24: [  // Guest 666 (Evil)
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Guest 666 (Evil)."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  25: [  // Jeff The Killer
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Jeff The Killer."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  26: [  // SalmanPetir1
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of SalmanPetir1."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  27: [  // Zombie King
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Zombie King."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  28: [  // King
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of King."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  29: [  // Doombringer
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Doombringer."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  30: [  // The Spectre
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of The Spectre."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  31: [  // 226w6
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of 226w6."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  32: [  // 118o8
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of 118o8."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  33: [  // Job Application
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Job Application."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  34: [  // Rochas313
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Rochas313."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  35: [  // Cappy0
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Cappy0."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  36: [  // ALLGODFATHER
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of ALLGODFATHER."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ],
  37: [  // Veeronica
    {
      id: "default",
      name: "Default",
      description: "The standard appearance of Veeronica."
    },
    {
      id: "yourself",
      name: "Yourself",
      description: "Transform this character into yourself with your username and profile image."
    }
  ]
};