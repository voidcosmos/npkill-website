import { type Tweet } from "./tweet.interface";

export const Tweets: Tweet[] = [
  {
    name: "gabipuricelli.btc.",
    text: "Herramienta gratis : npkill . El disco no se te llena de archivos grandes , se te llena de node_modules de proyectos que no abris hace meses . npx npkill los lista con su tamaño y borras ahí mismo . El flag que casi nadie usa : --older-than 90 , solo te muestra lo que no tocas desde hace tres meses .",
    profileImg:
      "https://pbs.twimg.com/profile_images/1613636482886996004/Pn0iOyuO_normal.jpg",
    date: new Date("2026-11-20"),
    source: "https://x.com/gabipuricelli/status/2123778400225751301",
  },
  {
    name: "David Tereba",
    text: "npkill is a good one. Two things that help: run it as `npx npkill -d ~/code` so it only scans your projects folder, and if you use pnpm, `pnpm store prune` clears old package versions from the shared store that npkill never sees.",
    profileImg:
      "https://pbs.twimg.com/profile_images/2086864074600558592/O5MszZ2C_normal.jpg",
    date: new Date("2026-11-20"),
    source: "https://x.com/devdawe/status/2123741761193279529",
  },
  {
    name: "yoDEV.dev",
    text: "Eliminar node modules ya no es lo único que hace npkill: probamos la 1.0 en siete ecosistemas y no marcó ni una carpeta que no debía.\n\n[…] En nuestra prueba yoDEV Tested encontró las 14 carpetas de compilación reales y respetó las ocho que solo se parecían a una. […]",
    profileImg:
      "https://pbs.twimg.com/profile_images/2014780028395868160/pT4v5Hi9_normal.png",
    date: new Date("2026-11-18"),
    source: "https://x.com/dev_yodev61400/status/2123094176833122407",
  },
  {
    name: "Robert Sedovšek",
    text: "Naming has always been difficult in CS, but I didn't know that applies to naming products as well.\n\n👇 npkill, although maybe N stands for node_ and P for __pycache ¯\\_(ツ)_/¯",
    profileImg:
      "https://pbs.twimg.com/profile_images/1996889200147251200/BQE6x58O_normal.jpg",
    date: new Date("2026-11-18"),
    mediaSrc:
      "https://pbs.twimg.com/media/HXYzYvEW4AAFdmR?format=jpg&name=small",
    source: "https://x.com/sedovsek/status/2122941292300611921",
  },
  {
    name: "YorkDev",
    text: "npx npkill es un comando que todo dev JS debería tener a mano.\n\nLista tus node_modules con su tamaño y cuándo tocaste el proyecto, y los borras con Espacio. Desde la 1.0 también trae perfiles para Python, Rust y más.\n\nOjo: revisa antes de borrar. ¿Cuántos GB crees que liberarías?",
    profileImg:
      "https://pbs.twimg.com/profile_images/2108041001340112897/pVqNB6Ej_normal.jpg",
    date: new Date("2026-11-17"),
    source: "https://x.com/YoDevp/status/2122835892087693420",
  },
  {
    name: "Miguel Ángel Durán",
    text: "TRUCAZO para liberar GIGAS de Disco Duro\nSi eres programador y usas npm...\n\nEjecuta este comando → npx npkill\n\nTe muestra las carpetas node_modules y su tamaño\nDale [Espacio] para eliminar las que ya no uses ↓",
    profileImg:
      "https://pbs.twimg.com/profile_images/1824773087323111424/-S3LUmjQ_normal.jpg",
    date: new Date("2026-11-17"),
    mediaSrc:
      "https://pbs.twimg.com/amplify_video_thumb/2122779003006169088/img/6EIvE_h9_moLa1Yd.jpg",
    source: "https://x.com/midudev/status/2122779035956572451",
  },
  {
    name: "Zaldih Dev",
    text: "🚀 npkill 1.0 ya está aquí\nEmpezó en 2019 como un experimento para borrar node_modules olvidados. 7 años después, ha liberado miles de gigas en ordenadores de todo el mundo.\n\nY tú, ¿cuántos gigas de basura tienes en tu pc?\n👉 npx npkill\n\nhttps://zaldih.com/post/npkill-v1-0-0/\n\n#JavaScript",
    profileImg:
      "https://pbs.twimg.com/profile_images/1639260893056753672/eD6xC0Cg_normal.jpg",
    date: new Date("2026-11-12"),
    mediaSrc:
      "https://pbs.twimg.com/amplify_video_thumb/2120859812837666816/img/WPQAAxK4sph4t24s.jpg",
    source: "https://x.com/imzaldih/status/2120861899046756832",
  },
  {
    name: "Nya",
    text: "#Npkill version 1.0.0 has just been released 🥳\n\nIt's just taken us:\n\n- 7 years\n- 33 contributors\n- 47 versions\n- 2555 cups of coffee\n\nhttps://github.com/voidcosmos/npkill\n\nThank you ❤️@imzaldih\n\nP.S. If anyone finds any bugs, you know what to do 😋\n\n#javascript",
    profileImg:
      "https://pbs.twimg.com/profile_images/1078240654352961536/hsW2VtHY_normal.jpg",
    date: new Date("2026-11-12"),
    source: "https://x.com/NyaGarcia/status/2120855813468405935",
  },
  {
    name: "Manz",
    text: "Si te molan herramientas de terminal: `ncdu` (es como Tree Size, para ver que es lo que más ocupa) y `npkill` (para eliminar node_modules perdidos)💖",
    profileImg:
      "https://pbs.twimg.com/profile_images/1386378668717613060/Ghr2DQuO_normal.jpg",
    date: new Date("2026-10-29"),
    source: "https://x.com/Manz/status/2115937217101357371",
  },
  {
    name: "flavio",
    text: "My ~/dev folder had 128 node_modules folders. 59 GB.\n\nnpx npkill found them in 13 seconds, with each one's size and days since I touched the project.\n\nSort with -s last-mod, press Space to delete. It flags app folders like ~/.cursor.\n\nI freed 49 GB!",
    profileImg:
      "https://pbs.twimg.com/profile_images/1084880084090146819/uFLTp7C1_normal.jpg",
    date: new Date("2026-10-06"),
    source: "https://x.com/flaviocopes/status/2107415202190987345",
  },
  {
    name: "Kuro",
    text: "he eliminado más de 20GB de node_modules con npkill y te recomiendo que hagas lo mismo",
    profileImg:
      "https://pbs.twimg.com/profile_images/2086627978356625408/Zus6jvQm_normal.jpg",
    date: new Date("2026-08-24"),
    mediaSrc:
      "https://pbs.twimg.com/media/HQgrDaOWAAAGija?format=jpg&name=small",
    source: "https://x.com/ikurotime/status/2091969446583672840",
  },
  {
    name: "Quiarom",
    text: 'Buenos días,\n\nRecuerden correr "npx npkill" de vez en cuando, para limpiar node_modules que no anden usando\n\nDe 29.05GB, pude liberar 13.05GB de puros proyectos viejos o ya cerrados ☠️',
    profileImg:
      "https://pbs.twimg.com/profile_images/2061271578348765184/2K8eKdhD_normal.jpg",
    date: new Date("2026-07-25"),
    mediaSrc:
      "https://pbs.twimg.com/media/HOElBrVWIAAkwjU?format=png&name=small",
    source: "https://x.com/QuiaromDev/status/2080985337233326274",
  },
  {
    name: "жирафєндєр",
    text: "Consejo aleatorio del día\n\nHay una herramienta llamada npkill, que escanea tu disco en busca de node_modules en todos los directorios. Genera una tabla con la ruta, el tamaño y el número de días desde la última modificación.\n\nUna vez cada medio año me acuerdo de ella. Esta vez eliminé 30 GB innecesarios de proyectos antiguos.",
    profileImg:
      "https://pbs.twimg.com/profile_images/1774087416048947200/bpMaSGx__normal.jpg",
    date: new Date("2026-07-10"),
    mediaSrc:
      "https://pbs.twimg.com/media/HM2o9QyWAAAilmJ?format=jpg&name=small",
    source: "https://x.com/giraffender/status/2075500783534018566",
  },
  {
    name: "Cassidy",
    text: "My computer was getting clogged with GBs of node_modules folders, and npx npkill helped me clean them up!",
    profileImg:
      "https://pbs.twimg.com/profile_images/2083035129157500929/l84D9Nhz_normal.jpg",
    date: new Date("2026-07-01"),
    source: "https://x.com/cassidoo/status/2072140636275228858",
  },
  {
    name: "Wes Bos",
    text: "I had over 100gb of node_modules on my machine and I'm ALWAYS out of space\n\nuse `npkill` to find and delete older node_module folders",
    profileImg:
      "https://pbs.twimg.com/profile_images/877525007185858562/7G9vGTca_normal.jpg",
    date: new Date("2026-06-23"),
    mediaSrc:
      "https://pbs.twimg.com/amplify_video_thumb/2069486516561182720/img/qz3qClrBbIQF7LwQ.jpg",
    source: "https://x.com/wesbos/status/2069486909974282307",
  },
  {
    name: "Tom Dörr",
    text: "Finds and removes heavy node_modules folders\n\nhttps://github.com/voidcosmos/npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/1905090420142379008/Ydq5So7B_normal.jpg",
    date: new Date("2026-06-01"),
    mediaSrc:
      "https://pbs.twimg.com/media/HJwntduXAAA4MoH?format=png&name=small",
    source: "https://x.com/tom_doerr/status/2061566393691021559",
  },
  {
    name: "Fayaz Ahmed",
    text: "Quarterly reminder to run npx npkill on your side projects folder.",
    profileImg:
      "https://pbs.twimg.com/profile_images/2044198899313979393/KepZgE0z_normal.jpg",
    date: new Date("2026-03-16"),
    mediaSrc:
      "https://pbs.twimg.com/media/HDfhgGpbsAApuFz?format=png&name=small",
    source: "https://x.com/fayazara/status/2033341831820488898",
  },
  {
    name: "Pamela Fox",
    text: "Just used npkill to find 17GB of node_modules on my machine. And I'm a \"Python developer\" 😉\n\n(17GB is actually a big deal for me to recover, as I literally had 20 MB left on my HD earlier today. I'll take all the gigs I can get.)",
    profileImg:
      "https://pbs.twimg.com/profile_images/2104723252866379776/q7_P3qxo_normal.jpg",
    date: new Date("2025-11-14"),
    mediaSrc:
      "https://pbs.twimg.com/media/G5skaBPbkAAsKts?format=jpg&name=small",
    source: "https://x.com/pamelafox/status/1989223797552214276",
  },
  {
    name: "Tulsi Prasad",
    text: "I don't know who needs to hear this, had to install MacOS Tahoe, needed 10 GB! 🥹\n\nTurns out with this super old tool — `npx npkill`  cleanup your entire desktop of stale node_modules inside projects.\n\nI saved 21GB and still have 10GB of essential node_modules left!",
    profileImg:
      "https://pbs.twimg.com/profile_images/1773358993341104128/SWkQ1yph_normal.jpg",
    date: new Date("2025-11-11"),
    mediaSrc:
      "https://pbs.twimg.com/media/G5fUXrxbcAsNz_W?format=jpg&name=small",
    source: "https://x.com/thebuildguy/status/1988291883786007029",
  },
  {
    name: "Drizzle ORM",
    text: "npx npkill\n\nthank me later",
    profileImg:
      "https://pbs.twimg.com/profile_images/1924491686622658561/3MiAto8o_normal.jpg",
    date: new Date("2025-11-04"),
    source: "https://x.com/DrizzleORM/status/1985752653083693458",
  },
  {
    name: "Jesse Hall",
    text: "I just cleaned up 42 GB of space from node_modules.\nIf you didn't know about this tool - bookmark!\n\n👉 go to your workspace folder and run `npx npkill`\n\nYou're welcome!!",
    profileImg:
      "https://pbs.twimg.com/profile_images/1757439647611756544/FZSJVzxa_normal.jpg",
    date: new Date("2025-10-21"),
    mediaSrc:
      "https://pbs.twimg.com/media/G30R-R5XgAAg8Cs?format=jpg&name=small",
    source: "https://x.com/codeSTACKr/status/1980759462068752492",
  },
  {
    name: "Lincoli Xavier ➜ extremeloop.club",
    text: "Se você trabalha com node, sempre lembre de rodar um\n\n$ npx npkill -s size\n\nPra limpar uns modulos esquecidos por aí :)",
    profileImg:
      "https://pbs.twimg.com/profile_images/2112703806702063616/-00tnLoA_normal.jpg",
    date: new Date("2025-08-21"),
    mediaSrc:
      "https://pbs.twimg.com/media/Gy4wbt2WwAA3tvx?format=jpg&name=small",
    source: "https://x.com/lincolixavier/status/1958556167837294636",
  },
  {
    name: "savokiss",
    text: "MBP 是 512GB 的，自从用了 nextjs, 空间越来越少，跟 gpt 交流了下，推荐了一个 npm 包:\nnpm install -g npkill\n然后运行 npkill， 可以交互式删除 node_modules\n\n扫描了一下，69GB😂，真的是黑洞",
    profileImg:
      "https://pbs.twimg.com/profile_images/1551113533168840704/jWaMI5zT_normal.jpg",
    date: new Date("2025-08-13"),
    mediaSrc:
      "https://pbs.twimg.com/media/GyNJK0paEAQyuhQ?format=jpg&name=small",
    source: "https://x.com/savokiss/status/1955487616662741438",
  },
  {
    name: "Sandro Volpicella",
    text: "My fricking mac always runs out of storage -> npx npkill finds all your node_modules and removes them\n\nI saved almost 100 GB like that 🤯",
    profileImg:
      "https://pbs.twimg.com/profile_images/1377902800403902466/0vsBAGnc_normal.jpg",
    date: new Date("2025-07-27"),
    source: "https://x.com/sandro_vol/status/1949349037322404093",
  },
  {
    name: "Mohit",
    text: "i just cleared up like 70gigs on my mac with one cli command\n\nnpx npkill\n\ncan't believe this is free",
    profileImg:
      "https://pbs.twimg.com/profile_images/1800369501264908288/O_6pPKsr_normal.jpg",
    date: new Date("2025-07-12"),
    mediaSrc:
      "https://pbs.twimg.com/media/GvniEtkXcAAhGaA?format=jpg&name=small",
    source: "https://x.com/Just_Moh_it/status/1943833708324061297",
  },
  {
    name: "EasyChen",
    text: "#Easy同学正在独立开发\n\n专门用来清理 node_modules 的 npkill 挺好用的，可以列表一一确认后再删除。\n我这120G 代码里边有60G 的 node_modules 😂 ，清理一遍感觉省了几十块钱",
    profileImg:
      "https://pbs.twimg.com/profile_images/2003997640367972352/ng6UJ5qp_normal.jpg",
    date: new Date("2025-03-11"),
    mediaSrc:
      "https://pbs.twimg.com/media/GlwWZorXMAAoAgY?format=png&name=small",
    source: "https://x.com/easychen/status/1899417791721030133",
  },
  {
    name: "Daniel Glejzner",
    text: "npx npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/1906557193479913472/npnFc5Vk_normal.jpg",
    date: new Date("2025-01-22"),
    mediaSrc:
      "https://pbs.twimg.com/media/Gh7Lv1-WgAAetbR?format=jpg&name=small",
    source: "https://x.com/DanielGlejzner/status/1882165725865169197",
  },
  {
    name: "Zafer Ayan",
    text: "Aralıklarla npkill çalıştırmak lazım",
    profileImg:
      "https://pbs.twimg.com/profile_images/2105583947908337664/NqgpucYL_normal.jpg",
    date: new Date("2025-01-17"),
    mediaSrc:
      "https://pbs.twimg.com/media/Ghel4-nWQAEC0Z6?format=jpg&name=small",
    source: "https://x.com/ZaferAyan/status/1880153818023022965",
  },
  {
    name: "Melvyn • Builder",
    text: "changer d'ordi = npkill tous les projets, les mettres sur un ssd et les remettre sur le nouveau mac🚀",
    profileImg:
      "https://pbs.twimg.com/profile_images/1825489034593898496/NGCphZnE_normal.jpg",
    date: new Date("2024-12-22"),
    mediaSrc:
      "https://pbs.twimg.com/media/GfYnXRpbQAArEH6?format=png&name=small",
    source: "https://x.com/melvynx/status/1870725979397894432",
  },
  {
    name: "Theo - t3.gg",
    text: "If you’re doing any JS, it’s probably node modules. Run npkill (and start using pnpm)",
    profileImg:
      "https://pbs.twimg.com/profile_images/2106484435382333440/vXOVE8EX_normal.jpg",
    date: new Date("2024-12-18"),
    source: "https://x.com/theo/status/1869231889313419424",
  },
  {
    name: "Arindam Majumder 𝕏",
    text: "Want to Remove old and heavy node_modules folders?\n\nUse:  $ npx npkill\n\nI just deleted 3GB using this",
    profileImg:
      "https://pbs.twimg.com/profile_images/2116532868478607360/V0TL53Ow_normal.jpg",
    date: new Date("2024-11-26"),
    mediaSrc:
      "https://pbs.twimg.com/media/GQ-aj0VW4AAdKIV?format=png&name=small",
    source: "https://x.com/Arindam_1729/status/1861386927099855293",
  },
  {
    name: "Brian Morrison II",
    text: "Ran out of space on my laptop today. Discovered npkill.\n\nHave much space now. Here's how it works:",
    profileImg:
      "https://pbs.twimg.com/profile_images/1894493745589936128/jGDoPm-q_normal.jpg",
    date: new Date("2024-10-15"),
    mediaSrc:
      "https://pbs.twimg.com/ext_tw_video_thumb/1846305471877050368/pu/img/yiKtCuLxqbk66PPZ.jpg",
    source: "https://x.com/brianmmdev/status/1846306000896143868",
  },
  {
    name: "Alex Sidorenko",
    text: "Delete unused node_modules with npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/1464291842556583940/wUMeeyr7_normal.jpg",
    date: new Date("2024-09-29"),
    mediaSrc:
      "https://pbs.twimg.com/ext_tw_video_thumb/1840469720627126272/pu/img/eyAn55Zc1IZjdEKE.jpg",
    source: "https://x.com/asidorenko_/status/1840470890212921535",
  },
  {
    name: "Rahul | Aerius Labs",
    text: "Just cleaned 70GB of rust build files and 19 GB of node modules. AMA\n\nSeriously, go use cargo-sweep and npkill, you'll thank me later",
    profileImg:
      "https://pbs.twimg.com/profile_images/1914295036226969600/OLvZQisx_normal.jpg",
    date: new Date("2024-09-23"),
    source: "https://x.com/Rahul__Ghangas/status/1838242355398262842",
  },
  {
    name: "Michael Callaghan",
    text: "`npx npkill` is reclaiming me about 60GB of disk space.",
    profileImg:
      "https://pbs.twimg.com/profile_images/1995661047877820416/zACg7HAb_normal.jpg",
    date: new Date("2024-06-24"),
    source: "https://x.com/walkingriver/status/1805375274273718338",
  },
  {
    name: "Juri Strumpflohner",
    text: "Friendly reminder: npx npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/1828140882626772992/L23psK4A_normal.jpg",
    date: new Date("2024-06-24"),
    mediaSrc:
      "https://pbs.twimg.com/media/GQ3HI0Sa0AAg8i-?format=jpg&name=small",
    source: "https://x.com/juristr/status/1805317984086536535",
  },
  {
    name: "JavaScript Daily",
    text: "PROTIP: Go grab npkill – https://npkill.js.org – run it on your project and do some much needed spring cleaning of your node_modules folders.\n\nnpx npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/1497227696438398981/zuPiHqzd_normal.jpg",
    date: new Date("2024-06-11"),
    mediaSrc:
      "https://pbs.twimg.com/media/GPzCRWBXYAAr1F6?format=jpg&name=small",
    source: "https://x.com/JavaScriptDaily/status/1800527717059698696",
  },
  {
    name: "Steve (Builder.io)",
    text: "super clear, actionable tip that anyone can benefit from. nice and legible too\n\nfor me, i didn't even know about npkill previously. i learned about it in 1 second from this screenshot, wen't \"damn i should do that, what a great tip\", give this a like, moved on with my life",
    profileImg:
      "https://pbs.twimg.com/profile_images/1733342770436472832/mBVPTgpn_normal.jpg",
    date: new Date("2024-06-10"),
    source: "https://x.com/Steve8708/status/1800223689256169768",
  },
  {
    name: "Kevin B. Ridgway",
    text: "node_modules got you down? :) Try this CLI!\n\nnpx npkill\n\nIt goes through a directory of projects and finds all your node_modules directories and allows you to select which one to delete.\n\nThank me later.\n\nI had 21GB of node_modules I could delete!",
    profileImg:
      "https://pbs.twimg.com/profile_images/2044073271398936576/E7mwtaa__normal.jpg",
    date: new Date("2024-06-09"),
    mediaSrc:
      "https://pbs.twimg.com/media/GPo0Gi1agAAU296?format=png&name=900x900",
    source: "https://x.com/program247365/status/1799808292065329220",
  },
  {
    name: "Hemanth G 👨🏻‍💻",
    text: "PSA to run your half yearly clean up. I just recovered ~150 GB on my Mac.\n\n1. docker system prune -a -f --volumes\n2. npx npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/1495504398411509760/Kru-OxJc_normal.jpg",
    date: new Date("2024-06-09"),
    source: "https://x.com/hemanthg4/status/1799711313209463212",
  },
  {
    name: "Yoav Ganbar",
    text: "Reminder to run npx npkill every once in a while.\n\nYour hard disk will thank you.",
    profileImg:
      "https://pbs.twimg.com/profile_images/1403375405332041733/YKzFiS7g_normal.jpg",
    date: new Date("2024-06-07"),
    mediaSrc:
      "https://pbs.twimg.com/media/GPgHb5kXgAASdLA?format=png&name=small",
    source: "https://x.com/HamatoYogi/status/1799196423189369025",
  },
  {
    name: "Fernando Rojo",
    text: "favorite command: npx npkill https://github.com/voidcosmos/npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/1182392379761987591/9XPy4NfP_normal.jpg",
    date: new Date("2024-06-06"),
    source: "https://x.com/fernandorojo/status/1798632359463715008",
  },
  {
    name: "wés",
    text: "Yeah... `npkill` saves lives",
    profileImg:
      "https://pbs.twimg.com/profile_images/1817341352629207041/AqToc8VD_normal.jpg",
    date: new Date("2024-06-06"),
    source: "https://x.com/wesleycoder/status/1798826832529412239",
  },
  {
    name: "Zaldih Dev",
    text: "🚀 New release of #npkill (v0.12.0)\n\nIf you are a developer in the javascript ecosystem you will probably be interested.\n\n👉 Discover whats new in https://imzaldih.com/en/post/npkill-0.12.0/\n\n#nodejs #javascript #WebDevelopment #opensource",
    profileImg:
      "https://pbs.twimg.com/profile_images/1639260893056753672/eD6xC0Cg_normal.jpg",
    date: new Date("2024-05-30"),
    mediaSrc: "https://imzaldih.com/_astro/cover.-Zk8-Hl4.webp",
    source: "https://x.com/imzaldih/status/1796189602710958580",
  },
  {
    name: "Alex Streza",
    text: "Just run 'npx npkill'.\n\nThank me later.",
    profileImg:
      "https://pbs.twimg.com/profile_images/1970023393626890240/wIbfGPeE_normal.jpg",
    date: new Date("2024-05-06"),
    mediaSrc:
      "https://pbs.twimg.com/media/GM4lMEqa4AAu69i?format=jpg&name=small",
    source: "https://x.com/alex_streza/status/1787406996049993914",
  },
  {
    name: "unpunnyfuns",
    text: "`npx npkill` is probably my fourth most used command at this stage.",
    profileImg:
      "https://pbs.twimg.com/profile_images/1792995059480055809/tMDWFyEE_normal.jpg",
    date: new Date("2024-04-12"),
    source: "https://twitter.com/unpunnyfuns/status/1778794468394848383",
  },
  {
    name: "Warp",
    text: "When you get a bit too ambitious with your side projects, you end up having GB worth of node_modules.\n\nnpkill will find and remove old node_modules folders for you.",
    profileImg:
      "https://pbs.twimg.com/profile_images/2089744783694606336/p0K5KSLo_normal.jpg",
    date: new Date("2024-04-11"),
    mediaSrc:
      "https://pbs.twimg.com/ext_tw_video_thumb/1767245355219906560/pu/img/NBg4XqrhksqIYz1v.jpg",
    source: "https://twitter.com/warpdotdev/status/1767245510501413298",
  },
  {
    name: "~~~",
    text: "holy just freed up 5 gb of space by uninstallin node_modules with ´pnpx npkill´ 💀",
    profileImg:
      "https://pbs.twimg.com/profile_images/2022458951481040899/Ix6QBC8y_normal.jpg",
    date: new Date("2024-04-08"),
    source: "https://twitter.com/Skuiggly/status/1777124827146424323",
  },
  {
    name: "RaZaan",
    text: "Weekend cleanup\n- Deleted ~13.45 GB of node_modules using `npx npkill`\n- Deleted mysql error log file ~13 GB",
    profileImg:
      "https://pbs.twimg.com/profile_images/1998651994278346752/XAhLWTJy_normal.jpg",
    date: new Date("2024-04-06"),
    source: "https://twitter.com/razaanstha/status/1776468165955883409",
  },
  {
    name: "julio cesar",
    text: "It’s npx npkill day",
    profileImg:
      "https://pbs.twimg.com/profile_images/1461383782993469440/MY3kEfBD_normal.jpg",
    date: new Date("2024-04-02"),
    source: "",
  },
  {
    name: "Anish",
    text: "Never thought i'd use npkill ever, but the node modules were making a hole in my ssd. Switching to pnpm (where files inside node modules are cloned or hard linked from a single content-addressable storage) 🔥.\n#npm #webdevelopment #nodejs #SoftwareDevelopment #javascript #reactjs",
    profileImg:
      "https://pbs.twimg.com/profile_images/2042152302585507842/2i6-nJZz_normal.jpg",
    date: new Date("2024-03-12"),
    mediaSrc:
      "https://pbs.twimg.com/media/GIf4CYbbQAAgdmv?format=jpg&name=small",
    source: "https://twitter.com/itsanishmv/status/1767654102060961868",
  },
  {
    name: "Nkemjika.eth",
    text: "Can’t wait to get home and #npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/1499200679264632835/Xmz8Yuy__normal.jpg",
    date: new Date("2024-03-11"),
    source: "https://twitter.com/Nkemjikanma/status/1767245711781876223",
  },
  {
    name: "Gambhir",
    text: "How much space does all your node_module takes? \n\nCheck by using `npkill`",
    profileImg:
      "https://pbs.twimg.com/profile_images/1841840712276393984/d6q4iGph_normal.jpg",
    date: new Date("2024-03-08"),
    mediaSrc:
      "https://pbs.twimg.com/media/GIJ3KidakAASekL?format=jpg&name=small",
    source: "https://twitter.com/gambhir_sharma/status/1766105388271993070",
  },
  {
    name: "Kartik Jolapara",
    text: "Always\n\nnpx npkill\n\nonce in a while",
    profileImg:
      "https://pbs.twimg.com/profile_images/1648646160612196352/n1qx-vE0_normal.jpg",
    date: new Date("2024-02-02"),
    mediaSrc:
      "https://pbs.twimg.com/media/GFVF3UNbEAAfX8A?format=png&name=small",
    source: "https://twitter.com/codingmickey/status/1753384732770082967",
  },
  {
    name: "Luis Llamas",
    text: '¿Hasta el moño de que la carpetas "node_modules" de tu ordenador ocupen un montón de disco duro? 😠\n\nCon npkill puedes eliminar las carpetas "node_modules" de un directorio, pudiendo elegir cuales conservar y cuales eliminar 🚀\n\nSu uso es tan sencillo como\nnpx npkill',
    profileImg:
      "https://pbs.twimg.com/profile_images/1959508408471625728/2XREQ1QZ_normal.jpg",
    date: new Date("2024-01-18"),
    mediaSrc: "https://pbs.twimg.com/tweet_video_thumb/GEH5KPXW0AA95N1.jpg",
    source: "https://x.com/LuisLlamas/status/1747952653299032429",
  },
  {
    name: "Myk.eth",
    text: "Freeing up 34.45 GB with npkill 🙃",
    profileImg:
      "https://pbs.twimg.com/profile_images/2006868942283821056/jedq9boq_normal.jpg",
    date: new Date("2024-01-16"),
    mediaSrc:
      "https://pbs.twimg.com/media/GD-GJQFbAAAhME_?format=jpg&name=small",
    source: "https://twitter.com/mykcryptodev/status/1747262875650211850",
  },
  {
    name: "Braulio Diez {}",
    text: "Npkill está desarrollado por los alumnos de @Carlillo, una tool open source bokerona :), yo tb la tengo instalada, simple y útil",
    profileImg:
      "https://pbs.twimg.com/profile_images/2599449114/t1voraxnm9g21u1vlwok_normal.jpeg",
    date: new Date("2023-12-23"),
    source: "https://x.com/braulio_sl/status/1738568928945652142",
  },
  {
    name: "Midudev",
    text: "TRUCAZO para liberar GIGAS de Disco Duro.\nSi eres programador y usas NPM...\n\nEjecuta el comando: npx npkill\n\nTe muestra las carpetas node_modules y sus tamaños.\nDale [Espacio] para eliminar las que ya no uses ↓ ",
    profileImg:
      "https://pbs.twimg.com/profile_images/1824773087323111424/-S3LUmjQ_normal.jpg",
    date: new Date("2023-12-23"),
    mediaSrc:
      "https://pbs.twimg.com/ext_tw_video_thumb/1738564065939664896/pu/img/9gwRsumeVJETWa_X.jpg",
    source: "https://twitter.com/midudev/status/1738564098994921907",
  },
  {
    name: "Xavier0x35e81",
    text: "`npkill` should get a nobel prize!\n\nDevelopers need easy-to-use tools like this.\n\n@NyaBlk, @imzaldih, huge thanks for creating it!",
    profileImg:
      "https://pbs.twimg.com/profile_images/1907637492800708608/tVvPrshr_normal.jpg",
    date: new Date("2023-12-05"),
    source: "https://twitter.com/Xavier0x35e81/status/1731933779931848990",
  },
  {
    name: "Gregor Zunic",
    text: "Friendly daily reminder to\n\n$ npx npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/1980037752797175809/cTfw6IDz_normal.jpg",
    date: new Date("2023-09-27"),
    mediaSrc:
      "https://pbs.twimg.com/media/F7BRufJXAAAoFxk?format=png&name=small",
    source: "https://twitter.com/gregpr07/status/1706954390387515862",
  },
  {
    name: "Vikas",
    text: "I just tried npkill look like I will need to run once a week 🫨",
    profileImg:
      "https://pbs.twimg.com/profile_images/1504499307705438210/7GLsEL04_normal.jpg",
    date: new Date("2023-09-27"),
    mediaSrc:
      "https://pbs.twimg.com/media/F7BhBfSW8AEAnQ5?format=jpg&name=900x900",
    source: "https://twitter.com/vikaskad/status/1706970944466722892",
  },
  {
    name: "Vadim Savin 🚀 notJust Developer",
    text: "A friendly reminder to:\n\n$ npx npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/1501105735584956417/fdwpCup5_normal.jpg",
    date: new Date("2023-09-26"),
    mediaSrc:
      "https://pbs.twimg.com/media/F68PCOcX0AA4rDs?format=png&name=small",
    source: "https://twitter.com/VadimNotJustDev/status/1706599491577516194",
  },
  {
    name: "Boidu",
    text: "Holy shit this is a game changer",
    profileImg:
      "https://pbs.twimg.com/profile_images/2003904158823583744/Z230ZOc8_normal.jpg",
    date: new Date("2023-09-26"),
    mediaSrc:
      "https://pbs.twimg.com/media/F6-i3tobEAAEq40?format=jpg&name=small",
    source: "https://twitter.com/boidushya/status/1706761881690763564",
  },
  {
    name: "Christoffer Bjelke",
    text: "Can't believe I haven't found `npkill` before now.\n\nIt lets you interactivelly go through and purge old `node_modules` folders. I apparently had almost 37 GB of node_modules😅\n\nJust run `npx npkill`!",
    profileImg:
      "https://pbs.twimg.com/profile_images/2025969298695426048/tKttpJao_normal.jpg",
    date: new Date("2023-09-09"),
    mediaSrc:
      "https://pbs.twimg.com/media/F5kriTKW0AAEQwr?format=png&name=small",
    source: "https://x.com/chribjel/status/1700438437759762866",
  },
  {
    name: "Bonnie Simon",
    text: "I just saved over 25gigs of space with npkill.  Wow",
    profileImg:
      "https://pbs.twimg.com/profile_images/2084206523610464256/co-VA1m7_normal.jpg",
    date: new Date("2023-07-04"),
    mediaSrc:
      "https://pbs.twimg.com/media/F0Mzag_aIAA4NrY?format=png&name=360x360",
    source: "https://twitter.com/bOnstine/status/1676240056623972353",
  },
  {
    name: "Basharath",
    text: "Free up storage now 💡\n\nIf you are doing so many side projects, then probably the big node_modules might have taken up huge space on your computer. 💽\n\nClear node_modules using npkill 🧹\n\n> npx npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/1477906012241682434/imUMd_OQ_normal.jpg",
    date: new Date("2023-01-08"),
    mediaSrc:
      "https://pbs.twimg.com/media/Fl76_oaWQAAz_ph?format=jpg&name=small",
    source: "https://twitter.com/wahVinci/status/1612001692425359361",
  },

  {
    name: "flavio",
    text: "TIL about `npx npkill`, a way to find unused node_modules folders",
    profileImg:
      "https://pbs.twimg.com/profile_images/1084880084090146819/uFLTp7C1_normal.jpg",
    date: new Date("2022-12-23"),
    mediaSrc:
      "https://pbs.twimg.com/media/Fkp-iL0WAAA1i-y?format=jpg&name=small",
    source: "https://twitter.com/flaviocopes/status/1606235370022211586",
  },
  {
    name: "Florin Pop",
    text: "I just ran this command and freed up 5GB of space in my projects folder by deleting all the unused node_modules. 🤯\n\n`npx npkill`\n\nThanks to @codeSTACKr for this little hack!",
    profileImg:
      "https://pbs.twimg.com/profile_images/1834149228169342976/ABh8v7re_normal.jpg",
    date: new Date("2022-11-04"),
    mediaSrc:
      "https://pbs.twimg.com/media/FgtMeM_XgAEZgrX?format=jpg&name=small",
    source: "https://x.com/FlorinPop17/status/1588448637688119297",
  },
  {
    name: "Jess",
    text: "😵‍💫🗑 Just deleted well over 100GB of node_modules using `npx npkill`.",
    profileImg:
      "https://pbs.twimg.com/profile_images/1969826920461131776/hTGE4SkF_normal.jpg",
    date: new Date("2022-08-01"),
    source: "https://twitter.com/_jessicasachs/status/1553934154718486528",
  },
  {
    name: "Dominik",
    text: "I'm using `npx npkill` regularly and its a lifesaver in monorepos 🙌",
    profileImg:
      "https://pbs.twimg.com/profile_images/2066493098058739712/7vY_pI84_normal.jpg",
    date: new Date("2022-06-30"),
    source: "https://x.com/TkDodo/status/1542432716750307332",
  },
  {
    name: "Julien Renaux",
    text: 'Damn! I should run "npx npkill" more often:  33.47 GB of node_modules 😱',
    profileImg:
      "https://pbs.twimg.com/profile_images/2109019583419981824/HdwTBRiE_normal.jpg",
    date: new Date("2022-05-27"),
    mediaSrc:
      "https://pbs.twimg.com/media/FTxoLO0XEAE-xVf?format=png&name=small",
    source: "https://x.com/julienrenaux/status/1530213306413289473",
  },
  {
    name: "T. Eric Cabrel",
    text: "I’m always impressed by the disk space taken by the node_modules.\nI just saved 17GB of disk space using npkill. An awesome tool 👌",
    profileImg:
      "https://pbs.twimg.com/profile_images/1403603384922411008/fimgRKyp_normal.jpg",
    date: new Date("2022-05-09"),
    source: "https://x.com/tericcabrel/status/1523776752254066688",
  },
  {
    name: "Manz",
    text: "🧹¿Necesitas liberar espacio en disco?\n\nEjecutando el comando `npx npkill` podrás ver una lista de los proyectos Javascript existentes (a partir de la carpeta actual), y cuanto ocupa su `node_modules/`.\n\nCon espacio puedes borrar su `node_modules/`:\n➡https://npkill.js.org",
    profileImg:
      "https://pbs.twimg.com/profile_images/1386378668717613060/Ghr2DQuO_normal.jpg",
    date: new Date("2022-05-03"),
    mediaSrc:
      "https://pbs.twimg.com/media/FR2cjamWYAAFZTn?format=jpg&name=small",
    source: "https://x.com/Manz/status/1521545642019012610",
  },
  {
    name: "Minko Gechev",
    text: "Use npkill to free up space by removing unused node_modules\n\nI released over 100GB!",
    profileImg:
      "https://pbs.twimg.com/profile_images/1628839422165917696/FaWkwcBP_normal.jpg",
    date: new Date("2022-01-20"),
    mediaSrc: "",
    source: "https://twitter.com/mgechev/status/1484035520124669955",
  },
  {
    name: "Anartz Mugika Ledo",
    text: "npkill salvando los muebles, que pasada, 13 GB solo en módulos de node, desde ya tengo que usar pnp si o si. Vamos a ir probando y ya cuento",
    profileImg:
      "https://pbs.twimg.com/profile_images/1539226286601682944/DjYDptHu_normal.jpg",
    date: new Date("2021-11-07"),
    mediaSrc:
      "https://pbs.twimg.com/media/FDnRqJvXMAgJT5u?format=jpg&name=small",
    source: "https://x.com/mugan86/status/1457426487917883393",
  },
  {
    name: "gsimone",
    text: "I don't know who needs to hear this, but:\n\n`npx npkill`\n\nto get a cool wizard to delete node_modules from a directory\n\nhttps://npmjs.com/package/npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/2104871044322316288/xE-daY_Q_normal.jpg",
    date: new Date("2021-10-13"),
    source: "https://x.com/Gsimone/status/1448252324967854088",
  },
  {
    name: "Matt Solomon",
    text: "Just learned about npkill by @NyaBlk and freed up ~60 GB of node_modules junk 🔥\nhttps://github.com/voidcosmos/npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/1219772448918294531/-1fsBmSq_normal.jpg",
    date: new Date("2021-08-17"),
    source: "https://x.com/msolomon44/status/1427716083734106112",
  },
  {
    name: "Carlos Caballero",
    text: "Two years ago an opensource project was started by friends who wanted to contribute to the #javascript community. Today it reaches almost 5k on Github #npkill What are you waiting to start? Thanks guys, this was the first of many steps💜 https://github.com/voidcosmos/npkill #100DaysOfCode",
    profileImg:
      "https://pbs.twimg.com/profile_images/1519684231378653184/jtNtUlUQ_x96.jpg",
    date: new Date("2021-08-08"),
    mediaSrc:
      "https://pbs.twimg.com/media/E8OJ6enXsAITWfw?format=jpg&name=large",
    source: "https://twitter.com/Carlillo/status/1424133547510620160",
  },
  {
    name: "Chris Sev",
    text: "run this command and see how many node_modules folders you have lying around\n\nhttps://github.com/voidcosmos/npkill#readme",
    profileImg:
      "https://pbs.twimg.com/profile_images/2110945158443524096/N_p3DRhx_normal.jpg",
    date: new Date("2021-03-30"),
    mediaSrc:
      "https://pbs.twimg.com/media/ExwZOmgVgAANVdq?format=jpg&name=small",
    source: "https://x.com/chrissev/status/1377003722287419392",
  },
  {
    name: "Fireship",
    text: "3 ways to deal with unwanted node_modules...\n\n🔨 Run npx rimraf ./**/node_modules\n🥋 Run the npkill package by @NyaBlk\n👋 Use pnpm instead of npm\n\n📺#shorts #javascript https://youtu.be/qOSH2pYg6m8",
    profileImg:
      "https://pbs.twimg.com/profile_images/1436819851566219267/HEffZjvP_normal.jpg",
    date: new Date("2021-03-30"),
    source: "https://x.com/fireship_dev/status/1376916933392523266",
  },
  {
    name: "goncy.tsx",
    text: "Friendly reminder de que existe npkill, que te deja ahorrar espacio borrando las carpetas node_modules de proyectos que no usas habitualmente, simplemente te paras en la carpeta que tiene los proyectos y corres `npx npkill` ✨.",
    profileImg:
      "https://pbs.twimg.com/profile_images/2085397024493461504/abAQIPBF_normal.jpg",
    date: new Date("2021-03-11"),
    mediaSrc:
      "https://pbs.twimg.com/media/EwNQGIhU8AEKsJB?format=jpg&name=small",
    source: "https://x.com/goncy/status/1370026882322808833",
  },
  {
    name: "Simon Wicki",
    text: "3/ npx npkill\n\nIt’s no secret that node_modules folders are the black holes of software development. This package will help you get back your disk space by selecting and deleting the node_modules of your (unused) projects.",
    profileImg:
      "https://pbs.twimg.com/profile_images/991612191991312386/DrWCwHbi_normal.jpg",
    date: new Date("2021-02-18"),
    mediaSrc: "https://pbs.twimg.com/tweet_video_thumb/EugEp5oXYAMiXZr.jpg",
    source: "https://x.com/zwacky/status/1362380799752998913",
  },
  {
    name: "Smashing Magazine",
    text: "Oh, this will come in handy.\n\nEasily find and remove old and heavy node_modules folders.\n\nhttps://github.com/voidcosmos/npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/1669591955653685248/mTxJyTGY_normal.jpg",
    date: new Date("2021-01-06"),
    mediaSrc: "https://pbs.twimg.com/tweet_video_thumb/ErEubMhWMAIfYx9.jpg",
    source: "https://x.com/smashingmag/status/1346951679598465025",
  },
  {
    name: "Ahmad Awais",
    text: "🤯 Free up GBs of node_modules in less than 30 secs.\n\n❯❯ $ npx npkill\n\nI've deleted 50 GB+ so far. #OneDevMinute",
    profileImg:
      "https://pbs.twimg.com/profile_images/2119893417430011904/VDalkMGK_normal.jpg",
    date: new Date("2020-10-15"),
    mediaSrc:
      "https://pbs.twimg.com/media/EkWJeW6WkAEsoep?format=jpg&name=small",
    source: "https://twitter.com/MrAhmadAwais/status/1316755713339863047",
  },
  {
    name: "Carlos Azaustre",
    text: "Esto es una maravilla:\n$ npx npkill\n\nSelecciona y borra los node_modules de los proyectos de tu equipo que elijas 🧹\n\nY es made in Spain 💪",
    profileImg:
      "https://pbs.twimg.com/profile_images/2101967014457737216/G5ge-Zi-_normal.jpg",
    date: new Date("2020-08-15"),
    mediaSrc:
      "https://pbs.twimg.com/media/EkZO-XLX0AMzb6h?format=jpg&name=small",
    source: "https://twitter.com/carlosazaustre/status/1316827491579891715",
  },
  {
    name: "Shashank Agrawal",
    text: "The benefit of keeping all the #Nodejs based projects in one directory so that you can clean up node_modules in one go using #npkill\n\nThanks, @NyaBlk & @juaniman99 for this wonderful library!\n\nSaved 10.59 GB 🎉🥳",
    profileImg:
      "https://pbs.twimg.com/profile_images/1842893686574891008/3kH9w66S_normal.jpg",
    date: new Date("2020-06-09"),
    mediaSrc:
      "https://pbs.twimg.com/media/EcgtfrqUwAABQ3U?format=jpg&name=small",
    source: "https://twitter.com/snagrawal11/status/1281324945255985152",
  },
  {
    name: "jhey ▲🐻🎈",
    text: "Node modules getting you down? 😢\n\nMachine putting on a little disk weight lately? 😋\n\nType this line in your terminal 👇\n\n`npx npkill` 😎\n\nAhhh. Feel the weight lifted from your disk 😅",
    profileImg:
      "https://pbs.twimg.com/profile_images/1534700564810018816/anAuSfkp_normal.jpg",
    date: new Date("2020-06-07"),
    source: "https://twitter.com/jh3yy/status/1280496348127801350",
  },
  {
    name: "Stephen Fluin",
    text: "I'm loving npkill. A huge thank you to @NyaBlk for this awesome tool.  https://github.com/voidcosmos/npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/420902127259889664/jKmT07lI_normal.jpeg",
    date: new Date("2020-05-20"),
    mediaSrc:
      "https://pbs.twimg.com/media/EYemRTJUYAAp0Yn?format=jpg&name=small",
    source: "https://x.com/stephenfluin/status/1263161111278305287",
  },
  {
    name: "Barret李靖",
    text: "推荐一个好用的 node_modules 命令行清理工具，npkill，https://github.com/voidcosmos/npkill，全盘扫完后，一个空格键删除，干干净净。",
    profileImg:
      "https://pbs.twimg.com/profile_images/639253390522843136/c96rrAfr_normal.jpg",
    date: new Date("2020-04-16"),
    mediaSrc:
      "https://pbs.twimg.com/media/EVsQnflU0AIFO7x?format=jpg&name=small",
    source: "https://x.com/Barret_China/status/1250611636743712768",
  },
  {
    name: "Addy Osmani",
    text: "`npkill` is great for listing large `node_modules` directories and removing old ones you don't need. Free up a few gigs!",
    profileImg:
      "https://pbs.twimg.com/profile_images/2090232066021769216/IwGLjoSy_normal.jpg",
    date: new Date("2020-03-29"),
    mediaSrc:
      "https://pbs.twimg.com/media/EUPOJFbUMAEq5zE?format=jpg&name=small",
    source: "https://x.com/addyosmani/status/1244187541168742400",
  },
  {
    name: "Glenn Reyes",
    text: "Cleaning up 160 GB (!!!) of node_modules folders on New Year's day. ✨\n\n`npx npkill`\n\nhttps://github.com/voidcosmos/npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/1741808472495169536/1U-4B5yE_normal.jpg",
    date: new Date("2020-01-01"),
    mediaSrc:
      "https://pbs.twimg.com/media/ENN_968W4AE7oQ1?format=png&name=small",
    source: "https://x.com/glnnreyes/status/1212453431509733377",
  },
  {
    name: "Wes Bos",
    text: "🔥 Free up hard drive space and delete node_modules folders\n\nRun `npx npkill`",
    profileImg:
      "https://pbs.twimg.com/profile_images/877525007185858562/7G9vGTca_normal.jpg",
    date: new Date("2019-12-05"),
    mediaSrc:
      "https://pbs.twimg.com/media/ELDJcAJWoAEKfEn?format=jpg&name=small",
    source: "https://x.com/wesbos/status/1202682611220566021",
  },
  {
    name: "Outsider",
    text: "npkill 덕에 작업 안하는 프로젝트에서 node_modules 제거하고 9.49gb 확보",
    profileImg:
      "https://pbs.twimg.com/profile_images/477411764816986112/iQKu5uqu_normal.jpeg",
    date: new Date("2019-12-05"),
    mediaSrc:
      "https://pbs.twimg.com/media/ELBOFTVUYAABTNl?format=jpg&name=small",
    source: "https://x.com/Outsideris/status/1202546962391691265",
  },
  {
    name: "Minko Gechev",
    text: "npkill is a neat tool that allows you to free up disk space by listing all the node_modules directories you have and letting you remove a subset of them\n\nOn the gif below you can see npkill finding over 100GBs of node_modules on my laptop 🤯\n\n📦 https://github.com/voidcosmos/npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/1628839422165917696/FaWkwcBP_normal.jpg",
    date: new Date("2019-10-22"),
    mediaSrc: "https://pbs.twimg.com/tweet_video_thumb/EHdgCXEWwAA_st7.jpg",
    source: "https://x.com/mgechev/status/1186522633464172544",
  },
  {
    name: "Stefan Judis",
    text: "Handy tool to free some space on your hard drive. 👇 I just cleared 3GB.\n\nhttps://github.com/voidcosmos/npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/1465780299380502537/pptBYF44_normal.jpg",
    date: new Date("2019-08-21"),
    source: "https://x.com/stefanjudis/status/1164194954777956352",
  },
  {
    name: "Tomek Sułkowski",
    text: '#JavaScript tip for today:\n\n"npkill" is a nifty little tool that shows all `node_modules` in your system - and allows to remove the selected ones.\n\nYou can quickly free up some serious gigs by taking care of the old/demo projects!',
    profileImg:
      "https://pbs.twimg.com/profile_images/1742141496797646848/2uoNZOfx_normal.jpg",
    date: new Date("2019-08-21"),
    mediaSrc: "",
    source: "https://twitter.com/sulco/status/1164151201002336256",
  },
  {
    name: "Álvaro A. Quirós",
    text: "Ei #javascript & #npm friends! you should try #npkill ;)\nI just freed up 26GB of memory from my unused node_modules! From @Carlillo, @NyaBlk & @juaniman99 thanks guys! 🍻 ",
    profileImg:
      "https://pbs.twimg.com/profile_images/1872262951316418560/TCzSARK8_normal.jpg",
    date: new Date("2019-08-19"),
    mediaSrc:
      "https://pbs.twimg.com/media/ECUjbe2XYAAQk01?format=jpg&name=small",
    source: "https://twitter.com/aloDev/status/1163375039556796418",
  },
  {
    name: "Carlos Caballero",
    text: "Today, I'm very happy to announce #npkill,  the solution to deleting node_modules easily, with style.\n\n✅ OpenSource 🎉\n✅ Developed by two of my students\n✅ +60GiB freed up in my computer\n🔗 https://carloscaballero.io/npkill/\n\n#javascript #angular #NodeJS #typescript @juaniman99  @NyaBlk",
    profileImg:
      "https://pbs.twimg.com/profile_images/1519684231378653184/jtNtUlUQ_normal.jpg",
    date: new Date("2019-08-08"),
    mediaSrc: "https://pbs.twimg.com/tweet_video_thumb/EBcrmpYXYAU11Zd.jpg",
    source: "https://x.com/Carlillo/status/1159443384194490368",
  },
  {
    name: "Nya",
    text: "Attention #JavaScript devs!! Tired of your project's dependencies eating up all the space on your disk?\n\nHere's how to easily get rid of old and dusty node_modules with ✨style✨\n\nhttps://github.com/voidcosmos/npkill\n\n#npkill #opensource",
    profileImg:
      "https://pbs.twimg.com/profile_images/1078240654352961536/hsW2VtHY_normal.jpg",
    date: new Date("2019-08-07"),
    source: "https://x.com/NyaGarcia/status/1159109051982241792",
  },
  {
    name: "Alberto Basalo",
    text: "Herramienta imprescindible ( #madeinspain ) para limpiar la mier... que se almacena en los node_modules  : npkill",
    profileImg:
      "https://pbs.twimg.com/profile_images/1626561489950715905/9UKK_RzV_normal.jpg",
    date: new Date("2019-08-01"),
    source: "https://twitter.com/AlbertoBasalo/status/1179004287717969920",
  },
];

/*
  {
    name: "",
    text: "",
    profileImg: "",
    date: new Date("2021-08-08"),
    mediaSrc: "",
    source: "",
  },
*/
