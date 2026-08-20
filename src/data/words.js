const wordsData = {
    'த': {
        words: [
            { word: 'தயிர்', splitText: 'த-யி-ர்', image: '/images/curd.png', audio: '/audio/tair.mp3', splitTextAudio: '/audio/ta-ir.mp3' },
            { word: 'தபால்', splitText: 'த-பா-ல்', image: '/images/latch.png', audio: '/audio/thapal.mp3', splitTextAudio: '/audio/tha-pa-l.mp3' },
            { word: 'தலை', splitText: 'த-லை', image: '/images/head.png', audio: '/audio/talai.mp3', splitTextAudio: '/audio/ta-la-i.mp3' },
            { word: 'தாமரை', splitText: 'தா-ம-ரை', image: '/images/lotus.png', audio: '/audio/tamari.mp3', splitTextAudio: '/audio/ta-ma-ri.mp3' },
            { word: 'தொப்பி', splitText: 'தொ-ப்-பி', image: '/images/cap.png', audio: '/audio/topi.mp3', splitTextAudio: '/audio/to-pi.mp3' },
            { word: 'தோசை', splitText: 'தோ-சை', image: '/images/dosa.png', audio: '/audio/dose.mp3', splitTextAudio: '/audio/do-se.mp3' },
            { word: 'தொங்கு', splitText: 'தொ-ங்-கு', image: '/images/gymnastic.png', audio: '/audio/togu.mp3', splitTextAudio: '/audio/to-gu.mp3' },
            { word: 'தண்ணி', splitText: 'தண்ணி', image: '/images/water.png', audio: '/audio/teni.mp3', splitTextAudio: '/audio/te-ni.mp3' },
            { word: 'தூசி', splitText: 'தூ-சி', image: '/images/dust.png', audio: '/audio/doosi.mp3', splitTextAudio: '/audio/doo-si.mp3' },
            { word: 'கடிதம்', splitText: 'க-டி-த-ம்', image: '/images/letter.png', audio: '/audio/kadidum.mp3', splitTextAudio: '/audio/kadi-dam.mp3' },
            { word: 'சதுரம்', splitText: 'ச-து-ர-ம்', image: '/images/square.png', audio: '/audio/chadurum.mp3', splitTextAudio: '/audio/cha-du-ram.mp3' },
            { word: 'புத்தகம்', splitText: 'பு-த்-த-க-ம்', image: '/images/book.png', audio: '/audio/book.mp3', splitTextAudio: '/audio/bo-ok.mp3' },
            { word: 'அவன் தண்ணி குடிக்குறான்', image: '/images/boy driniking water.png', audio: '/audio/avantanni.mp3' },
            { word: 'தக்காளி சிவப்பா இருக்கு', image: '/images/tomato.png', audio: '/audio/takkali.mp3' },
            { word: 'அந்த பையன் புது சட்ட போடுரான்', image: '/images/dress selection.png', audio: '/audio/andepaiyanpuduchatte.mp3' },
            { word: 'நானும் தம்பியும் ஒரு கொலத்துக்கு போனோம். அங்க நெரைய தண்ணி இருந்துச்சு. அதுல நெரைய தாமரை பூ அப்ரோம் தவலை இருந்துசு. அஙக இருந்த ஒரு மொதலைய பாத்து என்னோட தம்பி பயந்துட்டான்', image: '/images/crocodile.png', audio: '/audio/naanuthambiyumstory.mp3' }
        ],
        reinforcements: {
            negative: 'CloudRain'
        }
    },
    'க': {
        reinforcements: {
            positive: '/videos/positive.mp4',
            negative: 'CloudRain'
        },
        words: [
            { word: 'கரடி', splitText: 'க-ர-டி', image: '/images/karadi.png', audio: '/audio/karadi.mp3', splitTextAudio: '/audio/ka-ra-di.mp3' },
            { word: 'காது', splitText: 'கா-து', image: '/images/kaathu.png', audio: '/audio/kaathu.mp3', splitTextAudio: '/audio/kaa-tu.mp3' },
            { word: 'குதிரை', splitText: 'கு-தி-ரை', image: '/images/kuthirai.png', audio: '/audio/kuthirai.mp3', splitTextAudio: '/audio/ku-tu-rai.mp3' },
            { word: 'கண்ணு', splitText: 'க-ண்-ணு', image: '/images/kannu.png', audio: '/audio/kannu.mp3', splitTextAudio: '/audio/ka-nnu.mp3' },
            { word: 'கேரட்', splitText: 'கே-ரட்', image: '/images/carrot.png', audio: '/audio/carrot.mp3', splitTextAudio: '/audio/car-rot.mp3' },
            { word: 'கிணறு', splitText: 'கி-ண-று', image: '/images/kinaru.png', audio: '/audio/kinaru.mp3', splitTextAudio: '/audio/ki-na-ru.mp3' },
            { word: 'கண்ணாடி', splitText: 'கண்-ணா-டி', image: '/images/kannadi.png', audio: '/audio/kannadi.mp3', splitTextAudio: '/audio/kan-na-di.mp3' },
            { word: 'குடம்', splitText: 'கு-ட-ம்', image: '/images/kudam.png', audio: '/audio/kudam.mp3', splitTextAudio: '/audio/ku-da-m.mp3' },
            { word: 'கதவு', splitText: 'க-த-வு', image: '/images/kadhavu.png', audio: '/audio/kadavu.mp3', splitTextAudio: '/audio/ka-da-vu.mp3' },
            { word: 'தங்கச்சி', splitText: 'தங்-கச்-சி', image: '/images/thangachi.png', audio: '/audio/thangachi.mp3', splitTextAudio: '/audio/tha-ga-chi.mp3' },
            { word: 'கத்திரிக்கா', splitText: 'கத்-திரி-க்-கா', image: '/images/kattarika.png', audio: '/audio/kattirika.mp3', splitTextAudio: '/audio/ka-ti-ri-ka.mp3' },
            { word: 'பாக்கு', splitText: 'பா-க்கு', image: '/images/pakku.png', audio: '/audio/paaku.mp3', splitTextAudio: '/audio/pa-ku.mp3' },
            { word: 'கடுகு', splitText: 'க-டு-கு', image: '/images/kadugu.png', audio: '/audio/kadugu.mp3', splitTextAudio: '/audio/ka-du-gu.mp3' },
            { word: 'சக்கரம்', splitText: 'ச-க்-க-ர-ம்', image: '/images/chakkiram.png', audio: '/audio/chakaram.mp3', splitTextAudio: '/audio/ca-ka-ram.mp3' },
            { word: 'கொக்கு', splitText: 'கொ-க்-கு', image: '/images/kokku.png', audio: '/audio/kokku.mp3', splitTextAudio: '/audio/ko-kku.mp3' },
            { word: 'மிளகாய்', splitText: 'மி-ள-கா-ய்', image: '/images/melagaai.png', audio: '/audio/milagai.mp3', splitTextAudio: '/audio/mi-la-gai.mp3' },
            { word: 'பூசணிக்காய்', splitText: 'பூ-ச-ணி-க்-கா-ய்', image: '/images/pusanikai.png', audio: '/audio/pusanikai.mp3', splitTextAudio: '/audio/pu-sa-ni-kai.mp3' },
            { 
                word: 'காலைல கோழி கூவும்', 
                image: '/images/koli.png', 
                audio: '/audio/sentence1.mp3'
            },
            { 
                word: 'கிண்ணத்துல காபி இருக்கு', 
                image: '/images/kaapi.png', 
                audio: '/audio/sentence2.mp3'
            },
            { 
                word: 'குகை உள்ள சிங்கம் தூங்குது', 
                image: '/images/guhai.png', 
                audio: '/audio/sentence3.mp3'
            },
            {
                type: 'story',
                title: 'க - சிறுகதை',
                image: '/images/ka%20story.png',
                audio: '/audio/ka%20story.mp3',
                content: [
                    'ஒரு நாள் கருப்பு காக்கா காலைல கதவுக்கு மேல வந்து ஒக்காந்துச்சு அதுக்கு நானும் அக்காவும் சேர்ந்து சாப்பாடு போட்டோம்.'
                ]
            }
        ],
        reinforcements: {
            negative: 'CloudRain'
        }
    },
    'ங': {
        words: [
            { word: 'தங்கம்', splitText: 'த-ங்-க-ம்', image: '/images/thangam.png', audio: '/audio/thangam.mp3', splitTextAudio: '/audio/than-gam.mp3' },
            { word: 'பொங்கல்', splitText: 'பொ-ங்-க-ல்', image: '/images/pongal.png', audio: '/audio/pongal.mp3', splitTextAudio: '/audio/phon-gal.mp3' },
            { word: 'தேங்காய்', splitText: 'தே-ங்-கா-ய்', image: '/images/thengai.png', audio: '/audio/thengai.mp3', splitTextAudio: '/audio/then-gayi.mp3' },
            { word: 'நுங்கு', splitText: 'நு-ங்-கு', image: '/images/nungu.png', audio: '/audio/nogu.mp3', splitTextAudio: '/audio/no-gu.mp3' },
            { word: 'வெங்காயம்', splitText: 'வெ-ங்-கா-ய-ம்', image: '/images/vengaiyam.png', audio: '/audio/vengayam.mp3', splitTextAudio: '/audio/ve-ga-yam.mp3' },
            { word: 'மூங்கில்', splitText: 'மூ-ங்-கி-ல்', image: '/images/mungil.png', audio: '/audio/moogil.mp3', splitTextAudio: '/audio/mo-gi-l.mp3' },
            { word: 'முரங்க்கை', splitText: 'மு-ர-ங்-க்-கை', image: '/images/murungai.png', audio: '/audio/marangkai.mp3', splitTextAudio: '/audio/mu-rag-kai.mp3' },
            { word: 'சங்கு', splitText: 'ச-ங்-கு', image: '/images/sangu.png', audio: '/audio/sangu.mp3', splitTextAudio: '/audio/sa-n-gu.mp3' },
            { word: 'செங்கல்', splitText: 'செ-ங்-க-ல்', image: '/images/sengal.png', audio: '/audio/sengal.mp3', splitTextAudio: '/audio/se-ga-l.mp3' },
            { 
                word: 'எங்க வீட்டுல ஒருமாங்கா மரம் இருக்கு', 
                image: '/images/mango.png', 
                audio: '/audio/maanga.mp3'
            },
            { 
                word: 'என்னோட நாய் தூங்குது', 
                image: '/images/dogsen.png', 
                audio: '/audio/toogu.mp3'
            },
            { 
                word: 'நாங்க பூங்கா போனோம்', 
                image: '/images/park.png', 
                audio: '/audio/poonga.mp3'
            },
            {
                type: 'story',
                title: 'ங - சிறுகதை',
                image: process.env.PUBLIC_URL + '/images/park monkey fruits sleep.png',
                audio: process.env.PUBLIC_URL + '/audio/ngstory.mp3',
                content: [
                    'அம்மாவும் நானும் பூங்காக்கு போனோம். அங்க போய் பழங்கள் சாப்டோம். குரங்கு வந்து பழத்த தூக்கிட்டு போச்சு. அப்பறோம் தூங்குனோம்.'
                ]
            }
        ],
        reinforcements: {
            negative: 'FallingStar'
        }
    },
    'ன': {
        words: [
            // moved to 'ள' section
        ],
        reinforcements: {
            negative: 'FallingStar'
        }
    },
    'ள': {
        words: [
            { word: 'அப்பளம்', splitText: 'அ-ப்-ப-ள-ம்', image: '/images/appalam.png', audio: '/audio/appalam.mp3', splitTextAudio: '/audio/appa-lam.mp3' },
            { word: 'கிளி', splitText: 'கி-ளி', image: '/images/kili.png', audio: '/audio/kili.mp3', splitTextAudio: '/audio/ki-li.mp3' },
            { word: 'வெள்ளம்', splitText: 'வெ-ள்-ள-ம்', image: '/images/vellam.png', audio: '/audio/vellam.mp3', splitTextAudio: '/audio/ve-la-m.mp3' },
            { word: 'விளக்கு', splitText: 'வி-ள-க்-கு', image: '/images/vilakku.png', audio: '/audio/vilakku.mp3', splitTextAudio: '/audio/vi-la-ku.mp3' },
            { word: 'மஞ்சள்', splitText: 'ம-ஞ்-ச-ள்', image: '/images/manjal.png', audio: '/audio/manjal.mp3', splitTextAudio: '/audio/ma-in-jal.mp3' },
            { word: 'மூளை', splitText: 'மூ-ளை', image: '/images/moolai.png', audio: '/audio/moolai.mp3', splitTextAudio: '/audio/moo-lai.mp3' },
            { word: 'முள்ளு', splitText: 'மு-ள்-ளு', image: '/images/mullu.png', audio: '/audio/mullu.mp3', splitTextAudio: '/audio/mu-llu.mp3' },
            { word: 'வாள்', splitText: 'வா-ள்', image: '/images/vaalu.png', audio: '/audio/vaal.mp3', splitTextAudio: '/audio/vaa-l.mp3' },
            { word: 'பண்கள்', splitText: 'ப-ண்-க-ள்', image: '/images/bungal.png', audio: '/audio/bungal.mp3', splitTextAudio: '/audio/bu-n-gal.mp3' },
            { word: 'பென்சில்கள்', splitText: 'பெ-ன்-சி-ல்-க-ள்', image: '/images/Pencilgal.png', audio: '/audio/Pencilgal.mp3', splitTextAudio: '/audio/pe-in-cil-gal.mp3' },
            { word: 'யானைகள்', splitText: 'யா-னை-க-ள்', image: '/images/Yanaigal.png', audio: '/audio/Yanaigal.mp3', splitTextAudio: '/audio/ya-nai-gal.mp3' },
            { word: 'குழந்தைகள்', splitText: 'கு-ழ-ந்-தை-க-ள்', image: '/images/kuladaigal.png', audio: '/audio/Kuladaigal.mp3', splitTextAudio: '/audio/ku-la-in-dai-gal.mp3' },
            { word: 'தேள்', splitText: 'தே-ள்', image: '/images/teel.png', audio: '/audio/teel.mp3', splitTextAudio: '/audio/te-il.mp3' },
            { word: 'ஈசல்கள்', splitText: 'ஈ-ச-ல்-க-ள்', image: '/images/isal.png', audio: '/audio/isal.mp3', splitTextAudio: '/audio/i-sa-il.mp3' },
            { word: 'வீடுகள்', splitText: 'வீ-டு-க-ள்', image: '/images/veedugal.png', audio: '/audio/vedugal.mp3', splitTextAudio: '/audio/vee-du-ga-il.mp3' },
            { word: 'வீட்டுக்கு வெளிய அம்மா கோளம் போட்டடங்க', image: '/images/rangoli.png', audio: '/audio/kolam.mp3' },
            { word: 'வெள்ளெரிக்காய் ரொம்ப குளிர்ச்சியை இருக்கு', image: '/images/cucumber.png', audio: '/audio/vellarika.mp3' },
            { word: 'நா காடுக்கு போன அங்க இருந்த மரத்துல இருந்து இளநீர் கிழ விழுந்துச்சு. அது பக்கத்துல ஒரு புள்ளிமான் குளத்துல தண்ணி குடிச்சிட்டு இருந்துச்சு. அத வேட்டையாட ஒரு குள்ளநரி வெயிட் பண்ணிட்டு இருந்துச்சு', image: '/images/fox deer coconut.png', audio: '/audio/lastrory.mp3' },

        ],
        reinforcements: {
            negative: 'FallingStar'
        }
    },
    'ச': {
        words: [
            {
                word: 'சாக்',
                splitText: 'சா-க்',
                image: '/images/chalk.png',
                audio: '/audio/chalk.mp3',
                splitTextAudio: '/audio/ch-alk.mp3'
            },
            {
                word: 'சட்டி',
                splitText: 'ச-ட்-டி',
                image: '/images/pot.png',
                audio: '/audio/chatti.mp3',
                splitTextAudio: '/audio/cha-ti.mp3'
            },
            {
                word: 'சங்க்லி',
                splitText: 'ச-ங்-க்-லி',
                image: '/images/chain.png',
                audio: '/audio/changali.mp3',
                splitTextAudio: '/audio/cha-gli.mp3'
            },
            {
                word: 'சட்னி',
                splitText: 'ச-ட்-னி',
                image: '/images/chutney.png',
                audio: '/audio/chuntey.mp3',
                splitTextAudio: '/audio/chu-t-ney.mp3'
            },
            {
                word: 'செம்பருத்தி',
                splitText: 'செ-ம்ப-ரு-த்-தி',
                image: '/images/hibiscus.png',
                audio: '/audio/chambarti.mp3',
                splitTextAudio: '/audio/cham-barti.mp3'
            },
            {
                word: 'சிப்ஸ்',
                splitText: 'சி-ப்-ஸ்',
                image: '/images/chips.png',
                audio: '/audio/chips.mp3',
                splitTextAudio: '/audio/ch-ips.mp3'
            },
            {
                word: 'அவன் பென்ச் மேல உக்காந்துட்டு இருக்கான்',
                image: '/images/boy sitting on a bench.png',
                audio: '/audio/boyonbench.mp3'
            },
            {
                word: 'பசங்க பீச் ல குளிச்சிட்டு இருக்காங்க',
                image: '/images/kids playing with sand.png',
                audio: '/audio/beachboy.mp3'
            },
            {
                word: 'போன் சார்ஜ் ஆயிட்டு இருக்கு',
                image: '/images/charging.png',
                audio: '/audio/phonecharge.mp3'
            },
            {
                word: 'ஒரு நாள் நாங்க எல்லாரும் வெளிய போனோம். என்னக்கு புது சப்பல் வாங்கி கொடுத்தாங்க. அப்பறோம் நெரைய சாக்லேட் வாங்கி கொடுத்தாங்க. அப்ரோம் நாங்க ஜூ போனோம் அங்க நாங்க பச்ச பாம்பு அப்ரோம் சீட்டா பாத்தோம்.',
                image: '/images/zoo.png',
                audio: '/audio/orunalvelileponom.mp3'
            }
        ],
        reinforcements: {
            negative: 'CloudRain'
        }
    },
    'ம': {
        words: [
            // Add more words starting with 'ம' here in the future
        ],
        reinforcements: {
            negative: 'CloudRain'
        }
    },
    'ந': {
        words: [
            { word: 'நண்பன்', splitText: 'ந-ண்-ப-ன்', image: '/images/nanban.png', audio: '/audio/nanban.mp3', splitTextAudio: '/audio/na-in-ba-n.mp3' },
            { word: 'நூறுரூபாய்', splitText: 'நூ-று-ரூ-பா-ய்', image: '/images/nooru.png', audio: '/audio/nooru.mp3', splitTextAudio: '/audio/no-ru.mp3' },
            { word: 'நெத்தி', splitText: 'நெ-த்-தி', image: '/images/netti.png', audio: '/audio/netti.mp3', splitTextAudio: '/audio/ne-t-i.mp3' },
            { word: 'நகம்', splitText: 'ந-க-ம்', image: '/images/nagam.png', audio: '/audio/nagam.mp3', splitTextAudio: '/audio/na-ga-m.mp3' },
            { word: 'இந்திய', splitText: 'இ-ந்-தி-ய', image: '/images/india.png', audio: '/audio/india.mp3', splitTextAudio: '/audio/i-nd-ia.mp3' },
            { word: 'நத்தை', splitText: 'ந-த்-தை', image: '/images/nattai.png', audio: '/audio/natttai.mp3', splitTextAudio: '/audio/na-tt-ai.mp3' },
            { word: 'நாரி', splitText: 'நா-ரி', image: '/images/nari.png', audio: '/audio/nari.mp3', splitTextAudio: '/audio/na-ri.mp3' },
            { word: 'நூல்', splitText: 'நூ-ல்', image: '/images/nool.png', audio: '/audio/nool.mp3', splitTextAudio: '/audio/no-ol.mp3' },
            { word: 'நான்', splitText: 'நா-ன்', image: '/images/naan.png', audio: '/audio/naan.mp3', splitTextAudio: '/audio/na-an.mp3' },
            { word: 'பந்து', splitText: 'ப-ந்-து', image: '/images/pandhu.png', audio: '/audio/pandhu.mp3', splitTextAudio: '/audio/pa-n-dhu.mp3' },
            { word: 'ஆந்தை', splitText: 'ஆ-ந்-தை', image: '/images/andai.png', audio: '/audio/anndai.mp3', splitTextAudio: '/audio/an-n-dai.mp3' },
            { word: 'இளநீர்', splitText: 'இ-ள-நீ-ர்', image: '/images/yelanir.png', audio: '/audio/elanir.mp3', splitTextAudio: '/audio/e-la-nir.mp3' },
            { word: 'நிலா', splitText: 'நி-லா', image: '/images/nila.png', audio: '/audio/nila.mp3', splitTextAudio: '/audio/ni-la.mp3' },
            { word: 'சந்தை', splitText: 'ச-ந்-தை', image: '/images/sandai.png', audio: '/audio/sandai.mp3', splitTextAudio: '/audio/sa-n-dai.mp3' },
            { word: 'தந்தம்', splitText: 'த-ந்-த-ம்', image: '/images/dhandam.png', audio: '/audio/dhandam.mp3', splitTextAudio: '/audio/da-n-dam.mp3' },
            { word: 'நீந்து', splitText: 'நீ-ந்-து', image: '/images/neendhu.png', audio: '/audio/neendhu.mp3', splitTextAudio: '/audio/nee-n-dhu.mp3' },
            { word: 'நா நிலவ பாத்தன்', image: '/images/moon.png', audio: '/audio/nilaveparten.mp3' },
            { word: 'நா சந்தைக்கு போனே', image: '/images/market.png', audio: '/audio/sandaikkuponen.mp3' },
            { word: 'நா கடலுக்கு போன. அப்போ நானு நண்டு பாத்தன். அப்பறோம் நானு நட்சத்திரம் பாத்தன். அங்கக ஒரு அண்ணா நீல கடல்ல நீந்திட்டு இருந்தாங்க', image: '/images/beach.png', audio: '/audio/nanbeach.mp3' }
        ],
        reinforcements: {
            negative: 'CloudRain'
        }
    },
    'ட': {
        words: [
            {
                word: 'டம்ளர்',
                splitText: 'ட-ம்-ள-ர்',
                image: '/images/tumblur.png',
                audio: '/audio/tumblur.mp3',
                splitTextAudio: '/audio/tum-blur.mp3'
            },
            {
                word: 'டமாரம்',
                splitText: 'டமா-ர-ம்',
                image: '/images/drum.png',
                audio: '/audio/drum.mp3',
                splitTextAudio: '/audio/dr-um.mp3'
            },
            {
                word: 'டாக்டர்',
                splitText: 'டா-க்-ட-ர்',
                image: '/images/doctor.png',
                audio: '/audio/doctor.mp3',
                splitTextAudio: '/audio/doc-tor.mp3'
            },
            {
                word: 'டார்ச்',
                splitText: 'டா-ர்-ச்',
                image: '/images/torch.png',
                audio: '/audio/torch.mp3',
                splitTextAudio: '/audio/tor-ch.mp3'
            },
            {
                word: 'டாக்',
                splitText: 'டா-க்',
                image: '/images/dog.png',
                audio: '/audio/dog.mp3',
                splitTextAudio: '/audio/d-og.mp3'
            },
            {
                word: 'டோர்',
                splitText: 'டோ-ர்',
                image: '/images/door.png',
                audio: '/audio/door.mp3',
                splitTextAudio: '/audio/do-or.mp3'
            },
            {
                word: 'டீச்சர்',
                splitText: 'டீ-ச்-ச-ர்',
                image: '/images/teacher.png',
                audio: '/audio/teacher.mp3',
                splitTextAudio: '/audio/tea-ch-er.mp3'
            },
            {
                word: 'டிஸு',
                splitText: 'டி-ஸு',
                image: '/images/tissue.png',
                audio: '/audio/tissue.mp3',
                splitTextAudio: '/audio/ti-ssue.mp3'
            },
            {
                word: 'டிவி',
                splitText: 'டி-வி',
                image: '/images/tv.png',
                audio: '/audio/television.mp3',
                splitTextAudio: '/audio/tv.mp3'
            },
            {
                word: 'காடு',
                splitText: 'கா-டு',
                image: '/images/kadu.png',
                audio: '/audio/kadu.mp3',
                splitTextAudio: '/audio/ka-du.mp3'
            },
            {
                word: 'மாடு',
                splitText: 'மா-டு',
                image: '/images/cow.png',
                audio: '/audio/madu.mp3',
                splitTextAudio: '/audio/ma-du.mp3'
            },
            {
                word: 'குடை',
                splitText: 'கு-டை',
                image: '/images/umbrella.png',
                audio: '/audio/kudai.mp3',
                splitTextAudio: '/audio/ku-dai.mp3'
            },
            {
                word: 'கொடி',
                splitText: 'கொ-டி',
                image: '/images/flag.png',
                audio: '/audio/kodi.mp3',
                splitTextAudio: '/audio/ko-di.mp3'
            },
            {
                word: 'முட்டை',
                splitText: 'மு-ட்-டை',
                image: '/images/egg.png',
                audio: '/audio/mutai.mp3',
                splitTextAudio: '/audio/mu-tai.mp3'
            },
            {
                word: 'படம்',
                splitText: 'ப-ட-ம்',
                image: '/images/auditorium.png',
                audio: '/audio/padam.mp3',
                splitTextAudio: '/audio/pa-da-m.mp3'
            },
            {
                word: 'டொர்டோய்ஸ் வேகமா ஓடாது',
                image: '/images/tortise.png',
                audio: '/audio/tortise.mp3'
            },
            {
                word: 'டாக்டர் டேப்லெட் கொடுப்பாரு',
                image: '/images/medicine.png',
                audio: '/audio/doctortablet.mp3'
            },
            {
                type: 'story',
                title: 'ட - சிறுகதை',
                image: '/images/school and friends.png',
                audio: '/audio/orunalschool.mp3',
                content: [
                    'ஒரு நாள் ஸ்கூல் ல பாடம் படிச்சிட்டு இருக்கும்போது என்னக்கு டைஎர்ட அ இருந்துச்சு அப்போ என்னோட டீச்சர் என்ன டாக்டர் கிட்ட அனுப்புனாங்க அப்போ டாக்டர் என்னக்கு டாப்லெட்ஸ் கொடுத்தாங்க.'
                ]
            }
        ]
    },
    'ர': {
        words: [
            {
                word: 'ரயில்',
                splitText: 'ர-யி-ல்',
                image: '/images/rail.png',
                audio: '/audio/rail.mp3',
                splitTextAudio: '/audio/ra-il.mp3'
            },
            {
                word: 'ரோடு',
                splitText: 'ரோ-டு',
                image: '/images/road.png',
                audio: '/audio/road.mp3',
                splitTextAudio: '/audio/ro-ad.mp3'
            },
            {
                word: 'ரெண்டு',
                splitText: 'ரெ-ண்-டு',
                image: '/images/rendu.png',
                audio: '/audio/rendu.mp3',
                splitTextAudio: '/audio/re-n-du.mp3'
            },
            {
                word: 'ராக்கெட்',
                splitText: 'ரா-க்-கெ-ட்',
                image: '/images/rocket.png',
                audio: '/audio/rocket.mp3',
                splitTextAudio: '/audio/roc-ket.mp3'
            },
            {
                word: 'ருபாய்',
                splitText: 'ரு-பா-ய்',
                image: '/images/rupai.png',
                audio: '/audio/rubai.mp3',
                splitTextAudio: '/audio/ru-ba-i.mp3'
            },
            {
                word: 'ரேப்பிட்',
                splitText: 'ரே-ப்-பி-ட்',
                image: '/images/rabbit.png',
                audio: '/audio/rabbit.mp3',
                splitTextAudio: '/audio/ra-bi-t.mp3'
            },
            {
                word: 'ரசம்',
                splitText: 'ர-ச-ம்',
                image: '/images/rasam.png',
                audio: '/audio/rasam.mp3',
                splitTextAudio: '/audio/ra-sa-m.mp3'
            },
            {
                word: 'ரொட்டி',
                splitText: 'ரொ-ட்-டி',
                image: '/images/roti.png',
                audio: '/audio/roti.mp3',
                splitTextAudio: '/audio/ro-ti.mp3'
            },
            {
                word: 'ரிங்',
                splitText: 'ரி-ங்',
                image: '/images/ring.png',
                audio: '/audio/ring.mp3',
                splitTextAudio: '/audio/ri-ng.mp3'
            },
            {
                word: 'மழை பேய்ந்த அப்பறோம் நா ரெயின்போ பாத்தன்',
                image: '/images/rainbow.png',
                audio: '/audio/rainbow.mp3'
            },
            {
                word: 'ஹார்ஸ் ரொம்ப வேகமா ஓடும்',
                image: '/images/kuthirai.png',
                audio: '/audio/horse.mp3'
            },
            {
                word: 'இந்த ரூம் உள்ள ரெண்டு ரேப்பிட் இருக்கு',
                image: '/images/rabbit.png',
                audio: '/audio/rabbitsen.mp3'
            },
            {
                type: 'story',
                title: 'ர - சிறுகதை',
                image: '/images/train and cold.png',
                audio: '/audio/rastory.mp3',
                content: [
                    'என்னக்கு ரயில் வண்டில போக ரொம்ப பிடிக்கும். ஒரு நாள் நானும் என்னோட தம்பியும் ரயில் வண்டில போனோம் அப்போ ரொம்ப மழ பெய்ஞ்சுது. அதுனால எங்க ரெண்டு பேருக்கும் ரொம்ப குளூருச்சு.'
                ]
            }
        ],
        reinforcements: {
            negative: 'CloudRain'
        }
    },
    // Add other letters and their words here
    'ஜ': {
        words: [
            {
                word: 'ஜன்னல்',
                splitText: 'ஜ-ன்-ன-ல்',
                image: '/images/window.png',
                audio: '/audio/jarnal.mp3',
                splitTextAudio: '/audio/jar-na-l.mp3'
            },
            {
                word: 'ஜங்ரி',
                splitText: 'ஜ-ங்-ரி',
                image: '/images/jelabi.png',
                audio: '/audio/jagri.mp3',
                splitTextAudio: '/audio/ja-gri.mp3'
            },
            {
                word: 'ஜாமுன்',
                splitText: 'ஜா-மு-ன்',
                image: '/images/jamun.png',
                audio: '/audio/jamun.mp3',
                splitTextAudio: '/audio/ja-mun.mp3'
            },
            {
                word: 'ஜல்லடை',
                splitText: 'ஜ-ல்-ல-டை',
                image: '/images/jaradi.png',
                audio: '/audio/jaladai.mp3',
                splitTextAudio: '/audio/ja-la-dai.mp3'
            },
            {
                word: 'பஞ்சு',
                splitText: 'ப-ஞ்-சு',
                image: '/images/cotton.png',
                audio: '/audio/panju.mp3',
                splitTextAudio: '/audio/pa-nju.mp3'
            },
            {
                word: 'கஞ்சு',
                splitText: 'க-ஞ்-சு',
                image: '/images/ganji.png',
                audio: '/audio/kanju.mp3',
                splitTextAudio: '/audio/kan-ju.mp3'
            },
            {
                word: 'இஞ்சு',
                splitText: 'இ-ஞ்-சு',
                image: '/images/ginger.png',
                audio: '/audio/inji.mp3',
                splitTextAudio: '/audio/in-ji.mp3'
            },
            {
                word: 'உஞ்சல்',
                splitText: 'உ-ஞ்-ச-ல்',
                image: '/images/swing.png',
                audio: '/audio/unjal.mp3',
                splitTextAudio: '/audio/un-jal.mp3'
            },
            {
                word: 'தப்பு பண்றவஙக ஜெயில்ல இருப்பாங்க',
                image: '/images/jail.png',
                audio: '/audio/jail.mp3',
                text: 'தப்பு பண்றவங்க ஜெயில்ல இருப்பாங்க'
            },
            {
                word: 'அவன் ஜாக்கெட் போட்ருக்கான்',
                image: '/images/jacket.png',
                audio: '/audio/avejacket.mp3'
            },
            {
                word: 'ரொம்ப ஜனமா இருக்கு கடையில',
                image: '/images/shop.png',
                audio: '/audio/rombajanama.mp3'
            },
            {
                word: 'என்னக்கு ஒருநாள் ரொம்ப ஜொரம் வந்துச்சு. அதுனால அம்மா என்னக்கு கஞ்ஜி சாதமும் இன்ஜி போட்டா டீயும் என்னக்கு கொடுத்தாங்க. அதுக்கு அப்ரோம் ஜாலியா ஜம்ப் பன்னி வெளையாடுன.',
                image: '/images/fever.png',
                audio: '/audio/yanakuorunaljwaram.mp3'
            }
        ],
        reinforcements: {
            negative: 'CloudRain'
        }
    },
    'ஸ': {
        words: [
            {
                word: 'ஸாரி',
                splitText: 'ஸா-ரி',
                image: '/images/saree.png',
                audio: '/audio/saree.mp3',
                splitTextAudio: '/audio/sa-ree.mp3'
            },
            {
                word: 'ஸ்லிப்பர்',
                splitText: 'ஸ்-லி-ப்-ப-ர்',
                image: '/images/slipper.png',
                audio: '/audio/slipper.mp3',
                splitTextAudio: '/audio/sli-pp-er.mp3'
            },
            {
                word: 'சோளம்',
                splitText: 'சோ-ள-ம்',
                image: '/images/corn.png',
                audio: '/audio/solam.mp3',
                splitTextAudio: '/audio/so-lam.mp3'
            },
            {
                word: 'சாமந்தி',
                splitText: 'சா-ம-ந்-தி',
                image: '/images/savantigi.png',
                audio: '/audio/savanti.mp3',
                splitTextAudio: '/audio/sa-van-ti.mp3'
            },
            {
                word: 'சிவப்பு',
                splitText: 'சி-வ-ப்-பு',
                image: '/images/red.png',
                audio: '/audio/sivapu.mp3',
                splitTextAudio: '/audio/si-va-pu.mp3'
            },
            {
                word: 'சண்டை',
                splitText: 'ச-ண்-டை',
                image: '/images/fight.png',
                audio: '/audio/sandai.mp3',
                splitTextAudio: '/audio/sa-n-dai.mp3'
            },
            {
                word: 'சலூட்',
                splitText: 'ச-லூ-ட்',
                image: '/images/salute.png',
                audio: '/audio/salute.mp3',
                splitTextAudio: '/audio/sa-lu-te.mp3'
            },
            {
                word: 'ஸ்நேக்',
                splitText: 'ஸ்-நே-க்',
                image: '/images/snake.png',
                audio: '/audio/snake.mp3',
                splitTextAudio: '/audio/san-ke.mp3'
            },
            {
                word: 'குடிசை',
                splitText: 'கு-டி-சை',
                image: '/images/hut.png',
                audio: '/audio/kudisai.mp3',
                splitTextAudio: '/audio/ku-di-sai.mp3'
            },
            {
                word: 'விசிறி',
                splitText: 'வி-சி-றி',
                image: '/images/besinke.png',
                audio: '/audio/visiri.mp3',
                splitTextAudio: '/audio/vi-si-ri.mp3'
            },
            {
                word: 'ஐஸ்',
                splitText: 'ஐ-ஸ்',
                image: '/images/ice.png',
                audio: '/audio/ice.mp3',
                splitTextAudio: '/audio/i-c-e.mp3'
            },
            {
                word: 'கொசு',
                splitText: 'கொ-சு',
                image: '/images/mosquito.png',
                audio: '/audio/kosu.mp3',
                splitTextAudio: '/audio/ko-su.mp3'
            },
            {
                word: 'விசில்',
                splitText: 'வி-சி-ல்',
                image: '/images/whistel.png',
                audio: '/audio/whistel.mp3',
                splitTextAudio: '/audio/whi-st-el.mp3'
            },
            {
                word: 'பென்சில்',
                splitText: 'பெ-ன்-சி-ல்',
                image: '/images/pencil.png',
                audio: '/audio/pencil.mp3',
                splitTextAudio: '/audio/pen-cil.mp3'
            },
            {
                word: 'ஏரெஸ்ற்',
                splitText: 'ஏரெ-ஸ்-ற்',
                image: '/images/earser.png',
                audio: '/audio/earser.mp3',
                splitTextAudio: '/audio/ear-ser.mp3'
            },
            {
                word: 'ஊசி',
                splitText: 'ஊ-சி',
                image: '/images/injection.png',
                audio: '/audio/whosee.mp3',
                splitTextAudio: '/audio/oo-si.mp3'
            },
            {
                word: 'ஈசல்',
                splitText: 'ஈ-ச-ல்',
                image: '/images/fly.png',
                audio: '/audio/isal.mp3',
                splitTextAudio: '/audio/i-sal.mp3'
            },
            {
                word: 'வைரஸ்',
                splitText: 'வை-ர-ஸ்',
                image: '/images/virus.png',
                audio: '/audio/virus.mp3',
                splitTextAudio: '/audio/vi-r-us.mp3'
            },
            {
                word: 'பிஸ்ஸா',
                splitText: 'பி-ஸ்-ஸா',
                image: '/images/pizza.png',
                audio: '/audio/pizza.mp3',
                splitTextAudio: '/audio/pi-zza.mp3'
            },
            {
                word: 'கிளாஸ்',
                splitText: 'கி-ளா-ஸ்',
                image: '/images/glass.png',
                audio: '/audio/glass.mp3',
                splitTextAudio: '/audio/gl-ass.mp3'
            },
            {
                word: 'செஸ்',
                splitText: 'செ-ஸ்',
                image: '/images/chess.png',
                audio: '/audio/cheess.mp3',
                splitTextAudio: '/audio/ch-eess.mp3'
            },
            {
                word: 'ஸுலேஸ்',
                splitText: 'ஸு-லே-ஸ்',
                image: '/images/shoelace.png',
                audio: '/audio/shoelace.mp3',
                splitTextAudio: '/audio/shoe-lace.mp3'
            },
            {
                word: 'காசு',
                splitText: 'கா-சு',
                image: '/images/money.png',
                audio: '/audio/kasu.mp3',
                splitTextAudio: '/audio/ka-su.mp3'
            },
            {
                word: 'காஸ்',
                splitText: 'கா-ஸ்',
                image: '/images/gas.png',
                audio: '/audio/gas.mp3',
                splitTextAudio: '/audio/g-as.mp3'
            },
            {
                word: 'நூடில்ஸ்',
                splitText: 'நூ-டி-ல்-ஸ்',
                image: '/images/noodles.png',
                audio: '/audio/noodles.mp3',
                splitTextAudio: '/audio/noo-d-les.mp3'
            },
            {
                word: 'சாப்பாடு மேல கொசுவ்கள் இருவ்கள்',
                image: '/images/flies.png',
                audio: '/audio/sapadumelekosu.mp3'
            },
            {
                word: 'சிறுத்தை ரெண்டு சண்டை போடுது',
                image: '/images/lepord.png',
                audio: '/audio/sirutesandai.mp3'
            },
            {
                word: 'அம்மா எப்போவும், ஸ்கூல் முடிச்சிட்டு வந்ததும் என்னக்கு புடிச்ச ஸ்னாக்ஸ் பண்ணி தருவாக. இன்னைக்கு அம்மா என்னக்கு சீஸ் சாண்டவிச் பண்ணி அதுகூட சாஸ் ஊத்தி கொடுத்தாங்க',
                image: '/images/sandwich.png',
                audio: '/audio/sandwich.mp3'
            }
        ],
        reinforcements: {
            negative: 'CloudRain'
        }
    }
};

export default wordsData;
