const RAW_MEGA_POKEMON_DB = [
  { id: 'mega_venusaur', dexNumber: 3, pokeapiId: 10033, name: 'Mega Venusaur', types: ['Grass', 'Poison'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['bulbasaur', 'ivysaur', 'venusaur'] },
  { id: 'mega_charizard_x', dexNumber: 6, pokeapiId: 10034, name: 'Mega Charizard X', types: ['Fire', 'Dragon'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['charmander', 'charmeleon', 'charizard'] },
  { id: 'mega_charizard_y', dexNumber: 6, pokeapiId: 10035, name: 'Mega Charizard Y', types: ['Fire', 'Flying'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['charmander', 'charmeleon', 'charizard'] },
  { id: 'mega_blastoise', dexNumber: 9, pokeapiId: 10036, name: 'Mega Blastoise', types: ['Water'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['squirtle', 'wartortle', 'blastoise'] },
  { id: 'mega_beedrill', dexNumber: 15, pokeapiId: 10090, name: 'Mega Beedrill', types: ['Bug', 'Poison'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['weedle', 'kakuna', 'beedrill'] },
  { id: 'mega_pidgeot', dexNumber: 18, pokeapiId: 10073, name: 'Mega Pidgeot', types: ['Normal', 'Flying'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['pidgey', 'pidgeotto', 'pidgeot'] },
  { id: 'mega_raichu_x', dexNumber: 26, pokeapiId: 10304, name: 'Mega Raichu X', types: ['Electric'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['pichu', 'pikachu', 'raichu'] },
  { id: 'mega_raichu_y', dexNumber: 26, pokeapiId: 10305, name: 'Mega Raichu Y', types: ['Electric'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['pichu', 'pikachu', 'raichu'] },
  { id: 'mega_clefable', dexNumber: 36, pokeapiId: 10278, name: 'Mega Clefable', types: ['Fairy', 'Flying'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['cleffa', 'clefairy', 'clefable'] },
  { id: 'mega_alakazam', dexNumber: 65, pokeapiId: 10037, name: 'Mega Alakazam', types: ['Psychic'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['abra', 'kadabra', 'alakazam'] },
  { id: 'mega_victreebel', dexNumber: 71, pokeapiId: 10279, name: 'Mega Victreebel', types: ['Grass', 'Poison'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['bellsprout', 'weepinbell', 'victreebel'] },
  { id: 'mega_slowbro', dexNumber: 80, pokeapiId: 10071, name: 'Mega Slowbro', types: ['Water', 'Psychic'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['slowpoke', 'slowbro', 'slowking'] },
  { id: 'mega_gengar', dexNumber: 94, pokeapiId: 10038, name: 'Mega Gengar', types: ['Ghost', 'Poison'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['gastly', 'haunter', 'gengar'] },
  { id: 'mega_kangaskhan', dexNumber: 115, pokeapiId: 10039, name: 'Mega Kangaskhan', types: ['Normal'], category: 'Regional', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['kangaskhan'] },
  { id: 'mega_starmie', dexNumber: 121, pokeapiId: 10280, name: 'Mega Starmie', types: ['Water', 'Psychic'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['staryu', 'starmie'] },
  { id: 'mega_pinsir', dexNumber: 127, pokeapiId: 10040, name: 'Mega Pinsir', types: ['Bug', 'Flying'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['pinsir'] },
  { id: 'mega_gyarados', dexNumber: 130, pokeapiId: 10041, name: 'Mega Gyarados', types: ['Water', 'Dark'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['magikarp', 'gyarados'] },
  { id: 'mega_aerodactyl', dexNumber: 142, pokeapiId: 10042, name: 'Mega Aerodactyl', types: ['Rock', 'Flying'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['aerodactyl'] },
  { id: 'mega_dragonite', dexNumber: 149, pokeapiId: 10281, name: 'Mega Dragonite', types: ['Dragon', 'Flying'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['dratini', 'dragonair', 'dragonite'] },
  { id: 'mega_mewtwo_x', dexNumber: 150, pokeapiId: 10043, name: 'Mega Mewtwo X', types: ['Psychic', 'Fighting'], category: 'Legendary', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['mew', 'mewtwo'] },
  { id: 'mega_mewtwo_y', dexNumber: 150, pokeapiId: 10044, name: 'Mega Mewtwo Y', types: ['Psychic'], category: 'Legendary', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['mew', 'mewtwo'] },
  { id: 'mega_meganium', dexNumber: 154, pokeapiId: 10282, name: 'Mega Meganium', types: ['Grass', 'Fairy'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['chikorita', 'bayleef', 'meganium'] },
  { id: 'mega_feraligatr', dexNumber: 160, pokeapiId: 10283, name: 'Mega Feraligatr', types: ['Water', 'Dragon'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['totodile', 'croconaw', 'feraligatr'] },
  { id: 'mega_ampharos', dexNumber: 181, pokeapiId: 10045, name: 'Mega Ampharos', types: ['Electric', 'Dragon'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['mareep', 'flaaffy', 'ampharos'] },
  { id: 'mega_steelix', dexNumber: 208, pokeapiId: 10072, name: 'Mega Steelix', types: ['Steel', 'Ground'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['onix', 'steelix'] },
  { id: 'mega_scizor', dexNumber: 212, pokeapiId: 10046, name: 'Mega Scizor', types: ['Bug', 'Steel'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['scyther', 'scizor'] },
  { id: 'mega_heracross', dexNumber: 214, pokeapiId: 10047, name: 'Mega Heracross', types: ['Bug', 'Fighting'], category: 'Regional', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['heracross'] },
  { id: 'mega_skarmory', dexNumber: 227, pokeapiId: 10284, name: 'Mega Skarmory', types: ['Steel', 'Flying'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['skarmory'] },
  { id: 'mega_houndoom', dexNumber: 229, pokeapiId: 10048, name: 'Mega Houndoom', types: ['Dark', 'Fire'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['houndour', 'houndoom'] },
  { id: 'mega_tyranitar', dexNumber: 248, pokeapiId: 10049, name: 'Mega Tyranitar', types: ['Rock', 'Dark'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['larvitar', 'pupitar', 'tyranitar'] },
  { id: 'mega_sceptile', dexNumber: 254, pokeapiId: 10065, name: 'Mega Sceptile', types: ['Grass', 'Dragon'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['treecko', 'grovyle', 'sceptile'] },
  { id: 'mega_blaziken', dexNumber: 257, pokeapiId: 10050, name: 'Mega Blaziken', types: ['Fire', 'Fighting'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['torchic', 'combusken', 'blaziken'] },
  { id: 'mega_swampert', dexNumber: 260, pokeapiId: 10064, name: 'Mega Swampert', types: ['Water', 'Ground'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['mudkip', 'marshtomp', 'swampert'] },
  { id: 'mega_gardevoir', dexNumber: 282, pokeapiId: 10051, name: 'Mega Gardevoir', types: ['Psychic', 'Fairy'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['ralts', 'kirlia', 'gardevoir', 'gallade'] },
  { id: 'mega_sableye', dexNumber: 302, pokeapiId: 10066, name: 'Mega Sableye', types: ['Dark', 'Ghost'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['sableye'] },
  { id: 'mega_mawile', dexNumber: 303, pokeapiId: 10052, name: 'Mega Mawile', types: ['Steel', 'Fairy'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['mawile'] },
  { id: 'mega_aggron', dexNumber: 306, pokeapiId: 10053, name: 'Mega Aggron', types: ['Steel'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['aron', 'lairon', 'aggron'] },
  { id: 'mega_medicham', dexNumber: 308, pokeapiId: 10054, name: 'Mega Medicham', types: ['Fighting', 'Psychic'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['meditite', 'medicham'] },
  { id: 'mega_manectric', dexNumber: 310, pokeapiId: 10055, name: 'Mega Manectric', types: ['Electric'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['electrike', 'manectric'] },
  { id: 'mega_sharpedo', dexNumber: 319, pokeapiId: 10070, name: 'Mega Sharpedo', types: ['Water', 'Dark'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['carvanha', 'sharpedo'] },
  { id: 'mega_camerupt', dexNumber: 323, pokeapiId: 10087, name: 'Mega Camerupt', types: ['Fire', 'Ground'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['numel', 'camerupt'] },
  { id: 'mega_altaria', dexNumber: 334, pokeapiId: 10067, name: 'Mega Altaria', types: ['Dragon', 'Fairy'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['swablu', 'altaria'] },
  { id: 'mega_banette', dexNumber: 354, pokeapiId: 10056, name: 'Mega Banette', types: ['Ghost'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['shuppet', 'banette'] },
  { id: 'mega_chimecho', dexNumber: 358, pokeapiId: 10306, name: 'Mega Chimecho', types: ['Psychic', 'Steel'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['chingling', 'chimecho'] },
  { id: 'mega_absol', dexNumber: 359, pokeapiId: 10057, name: 'Mega Absol', types: ['Dark'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['absol'] },
  { id: 'mega_absol_z', dexNumber: 359, pokeapiId: 10307, name: 'Mega Absol Z', types: ['Dark', 'Ghost'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['absol'] },
  { id: 'mega_glalie', dexNumber: 362, pokeapiId: 10074, name: 'Mega Glalie', types: ['Ice'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['snorunt', 'glalie', 'froslass'] },
  { id: 'mega_salamence', dexNumber: 373, pokeapiId: 10089, name: 'Mega Salamence', types: ['Dragon', 'Flying'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['bagon', 'shelgon', 'salamence'] },
  { id: 'mega_metagross', dexNumber: 376, pokeapiId: 10076, name: 'Mega Metagross', types: ['Steel', 'Psychic'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['beldum', 'metang', 'metagross'] },
  { id: 'primal_kyogre', dexNumber: 382, pokeapiId: 10077, name: 'Primal Kyogre', types: ['Water'], category: 'Legendary', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['kyogre'] },
  { id: 'primal_groudon', dexNumber: 383, pokeapiId: 10078, name: 'Primal Groudon', types: ['Ground', 'Fire'], category: 'Legendary', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['groudon'] },
  { id: 'mega_latias', dexNumber: 380, pokeapiId: 10062, name: 'Mega Latias', types: ['Dragon', 'Psychic'], category: 'Legendary', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['latias'] },
  { id: 'mega_latios', dexNumber: 381, pokeapiId: 10063, name: 'Mega Latios', types: ['Dragon', 'Psychic'], category: 'Legendary', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['latios'] },
  { id: 'mega_rayquaza', dexNumber: 384, pokeapiId: 10079, name: 'Mega Rayquaza', types: ['Dragon', 'Flying'], category: 'Legendary', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['rayquaza'] },
  { id: 'mega_staraptor', dexNumber: 398, pokeapiId: 10308, name: 'Mega Staraptor', types: ['Fighting', 'Flying'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['starly', 'staravia', 'staraptor'] },
  { id: 'mega_lopunny', dexNumber: 428, pokeapiId: 10088, name: 'Mega Lopunny', types: ['Normal', 'Fighting'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['buneary', 'lopunny'] },
  { id: 'mega_garchomp', dexNumber: 445, pokeapiId: 10058, name: 'Mega Garchomp', types: ['Dragon', 'Ground'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['gible', 'gabite', 'garchomp'] },
  { id: 'mega_garchomp_z', dexNumber: 445, pokeapiId: 10309, name: 'Mega Garchomp Z', types: ['Dragon'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['gible', 'gabite', 'garchomp'] },
  { id: 'mega_lucario', dexNumber: 448, pokeapiId: 10059, name: 'Mega Lucario', types: ['Fighting', 'Steel'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['riolu', 'lucario'] },
  { id: 'mega_lucario_z', dexNumber: 448, pokeapiId: 10310, name: 'Mega Lucario Z', types: ['Fighting', 'Steel'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['riolu', 'lucario'] },
  { id: 'mega_abomasnow', dexNumber: 460, pokeapiId: 10060, name: 'Mega Abomasnow', types: ['Grass', 'Ice'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['snover', 'abomasnow'] },
  { id: 'mega_gallade', dexNumber: 475, pokeapiId: 10068, name: 'Mega Gallade', types: ['Psychic', 'Fighting'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['ralts', 'kirlia', 'gardevoir', 'gallade'] },
  { id: 'mega_froslass', dexNumber: 478, pokeapiId: 10285, name: 'Mega Froslass', types: ['Ice', 'Ghost'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['snorunt', 'glalie', 'froslass'] },
  { id: 'mega_heatran', dexNumber: 485, pokeapiId: 10311, name: 'Mega Heatran', types: ['Fire', 'Steel'], category: 'Legendary', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['heatran'] },
  { id: 'mega_darkrai', dexNumber: 491, pokeapiId: 10312, name: 'Mega Darkrai', types: ['Dark'], category: 'Mythical', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['darkrai'] },
  { id: 'mega_emboar', dexNumber: 500, pokeapiId: 10286, name: 'Mega Emboar', types: ['Fire', 'Fighting'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['tepig', 'pignite', 'emboar'] },
  { id: 'mega_excadrill', dexNumber: 530, pokeapiId: 10287, name: 'Mega Excadrill', types: ['Ground', 'Steel'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['drilbur', 'excadrill'] },
  { id: 'mega_audino', dexNumber: 531, pokeapiId: 10069, name: 'Mega Audino', types: ['Normal', 'Fairy'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['audino'] },
  { id: 'mega_scolipede', dexNumber: 545, pokeapiId: 10288, name: 'Mega Scolipede', types: ['Bug', 'Poison'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['venipede', 'whirlipede', 'scolipede'] },
  { id: 'mega_scrafty', dexNumber: 560, pokeapiId: 10289, name: 'Mega Scrafty', types: ['Dark', 'Fighting'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['scraggy', 'scrafty'] },
  { id: 'mega_eelektross', dexNumber: 604, pokeapiId: 10290, name: 'Mega Eelektross', types: ['Electric'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['tynamo', 'eelektrik', 'eelektross'] },
  { id: 'mega_chandelure', dexNumber: 609, pokeapiId: 10291, name: 'Mega Chandelure', types: ['Ghost', 'Fire'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['litwick', 'lampent', 'chandelure'] },
  { id: 'mega_golurk', dexNumber: 623, pokeapiId: 10313, name: 'Mega Golurk', types: ['Ground', 'Ghost'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['golett', 'golurk'] },
  { id: 'mega_chesnaught', dexNumber: 652, pokeapiId: 10292, name: 'Mega Chesnaught', types: ['Grass', 'Fighting'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['chespin', 'quilladin', 'chesnaught'] },
  { id: 'mega_delphox', dexNumber: 655, pokeapiId: 10293, name: 'Mega Delphox', types: ['Fire', 'Psychic'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['fennekin', 'braixen', 'delphox'] },
  { id: 'mega_greninja', dexNumber: 658, pokeapiId: 10294, name: 'Mega Greninja', types: ['Water', 'Dark'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['froakie', 'frogadier', 'greninja'] },
  { id: 'mega_pyroar', dexNumber: 668, pokeapiId: 10295, name: 'Mega Pyroar', types: ['Fire', 'Normal'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['litleo', 'pyroar'] },
  { id: 'mega_eternal_floette', dexNumber: 670, pokeapiId: 10296, name: 'Mega Eternal Floette', types: ['Fairy'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['flabebe', 'floette', 'florges'] },
  { id: 'mega_meowstic', dexNumber: 678, pokeapiId: 10314, name: 'Mega Meowstic', types: ['Psychic'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['espurr', 'meowstic'] },
  { id: 'mega_malamar', dexNumber: 687, pokeapiId: 10297, name: 'Mega Malamar', types: ['Dark', 'Psychic'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['inkay', 'malamar'] },
  { id: 'mega_barbaracle', dexNumber: 689, pokeapiId: 10298, name: 'Mega Barbaracle', types: ['Rock', 'Fighting'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['binacle', 'barbaracle'] },
  { id: 'mega_dragalge', dexNumber: 691, pokeapiId: 10299, name: 'Mega Dragalge', types: ['Poison', 'Dragon'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['skrelp', 'dragalge'] },
  { id: 'mega_hawlucha', dexNumber: 701, pokeapiId: 10300, name: 'Mega Hawlucha', types: ['Fighting', 'Flying'], category: 'Regional', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['hawlucha'] },
  { id: 'mega_zygarde', dexNumber: 718, pokeapiId: 10301, name: 'Mega Zygarde', types: ['Dragon', 'Ground'], category: 'Legendary', released: 0, shiny_released: 0, super_mega: 1, searchTerms: ['zygarde'] },
  { id: 'mega_diancie', dexNumber: 719, pokeapiId: 10075, name: 'Mega Diancie', types: ['Rock', 'Fairy'], category: 'Mythical', released: 1, shiny_released: 1, super_mega: 0, searchTerms: ['carbink', 'diancie'] },
  { id: 'mega_crabominable', dexNumber: 740, pokeapiId: 10315, name: 'Mega Crabominable', types: ['Fighting', 'Ice'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['crabrawler', 'crabominable'] },
  { id: 'mega_golisopod', dexNumber: 768, pokeapiId: 10316, name: 'Mega Golisopod', types: ['Bug', 'Steel'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['wimpod', 'golisopod'] },
  { id: 'mega_drampa', dexNumber: 780, pokeapiId: 10302, name: 'Mega Drampa', types: ['Normal', 'Dragon'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['drampa'] },
  { id: 'mega_magearna', dexNumber: 801, pokeapiId: 10317, name: 'Mega Magearna', types: ['Steel', 'Fairy'], category: 'Mythical', released: 0, shiny_released: 0, super_mega: 0, searchTerms: ['magearna'] },
  { id: 'mega_zeraora', dexNumber: 807, pokeapiId: 10319, name: 'Mega Zeraora', types: ['Electric'], category: 'Mythical', released: 0, shiny_released: 0, super_mega: 0, searchTerms: ['zeraora'] },
  { id: 'mega_falinks', dexNumber: 870, pokeapiId: 10303, name: 'Mega Falinks', types: ['Fighting'], category: 'Standard', released: 1, shiny_released: 1, super_mega: 1, searchTerms: ['falinks'] },
  { id: 'mega_scovillain', dexNumber: 952, pokeapiId: 10320, name: 'Mega Scovillain', types: ['Grass', 'Fire'], category: 'Standard', released: 0, shiny_released: 0, super_mega: 0, searchTerms: ['capsakid', 'scovillain'] },
  { id: 'mega_glimmora', dexNumber: 970, pokeapiId: 10321, name: 'Mega Glimmora', types: ['Rock', 'Poison'], category: 'Standard', released: 0, shiny_released: 0, super_mega: 0, searchTerms: ['glimmet', 'glimmora'] },
  { id: 'mega_curly_tatsugiri', dexNumber: 978, pokeapiId: 10322, name: 'Mega Curly Tatsugiri', types: ['Dragon', 'Water'], category: 'Standard', released: 0, shiny_released: 0, super_mega: 0, searchTerms: ['tatsugiri', 'curly'] },
  { id: 'mega_droopy_tatsugiri', dexNumber: 978, pokeapiId: 10323, name: 'Mega Droopy Tatsugiri', types: ['Dragon', 'Water'], category: 'Standard', released: 0, shiny_released: 0, super_mega: 0, searchTerms: ['tatsugiri', 'droopy'] },
  { id: 'mega_stretchy_tatsugiri', dexNumber: 978, pokeapiId: 10324, name: 'Mega Stretchy Tatsugiri', types: ['Dragon', 'Water'], category: 'Standard', released: 0, shiny_released: 0, super_mega: 0, searchTerms: ['tatsugiri', 'stretchy'] },
  { id: 'mega_baxcalibur', dexNumber: 998, pokeapiId: 10325, name: 'Mega Baxcalibur', types: ['Dragon', 'Ice'], category: 'Standard', released: 0, shiny_released: 1, super_mega: 0, searchTerms: ['frigibax', 'arctibax', 'baxcalibur'] }
];

// Łączy wspólne linie ewolucyjne (np. Ralts -> Gardevoir & Gallade, Snorunt -> Glalie & Froslass)
const termToGroup = new Map();
RAW_MEGA_POKEMON_DB.forEach((entry, idx) => {
  const terms = (entry.searchTerms || []).map((t) => t.toLowerCase().trim()).filter(Boolean);
  const matchedGroups = new Set();
  terms.forEach((t) => {
    if (termToGroup.has(t)) matchedGroups.add(termToGroup.get(t));
  });
  const groupId = matchedGroups.size > 0 ? Math.min(...matchedGroups) : idx;
  matchedGroups.forEach((g) => {
    for (const [k, v] of termToGroup.entries()) {
      if (v === g) termToGroup.set(k, groupId);
    }
  });
  terms.forEach((t) => termToGroup.set(t, groupId));
});

const groupTerms = new Map();
termToGroup.forEach((groupId, term) => {
  if (!groupTerms.has(groupId)) groupTerms.set(groupId, new Set());
  groupTerms.get(groupId).add(term);
});

export const MEGA_POKEMON_DB = RAW_MEGA_POKEMON_DB.map((entry, idx) => {
  const ownTerms = (entry.searchTerms || []).map((t) => t.toLowerCase().trim()).filter(Boolean);
  const merged = new Set(ownTerms);
  ownTerms.forEach((t) => {
    const groupId = termToGroup.get(t);
    const shared = groupTerms.get(groupId);
    if (shared) shared.forEach((st) => merged.add(st));
  });
  return {
    ...entry,
    familyId: ownTerms.length > 0 ? `fam_${termToGroup.get(ownTerms[0])}` : `dex_${entry.dexNumber}_${idx}`,
    searchTerms: Array.from(merged)
  };
});
