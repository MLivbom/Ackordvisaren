import React from 'react';
import { motion } from 'motion/react';
import { Guitar, Keyboard, Music, ExternalLink } from 'lucide-react';

const InformationSection: React.FC = () => {
  const instruments = [
    {
      id: 'guitar',
      name: 'Gitarr',
      icon: <Guitar size={24} />,
      history: 'Gitarrens rötter kan spåras över 4000 år tillbaka i tiden till instrument som lutan och vihuelan. Den moderna klassiska gitarren, som vi känner den idag, tog form i Spanien under mitten av 1800-talet tack vare Antonio de Torres Jurado, som ökade kroppens storlek och förfinade konstruktionen för bättre klang. På 1930-talet föddes den elektriska gitarren för att gitarrister skulle kunna höras i storband. Sedan dess har gitarren blivit ett av världens mest populära instrument inom allt från rock och pop till jazz och klassisk musik.',
      parts: [
        { name: 'Kropp (Body)', desc: 'Resonanslådan som förstärker strängarnas vibrationer akustiskt.' },
        { name: 'Hals (Neck)', desc: 'Den långa delen där man trycker ner strängarna för att ändra tonhöjd.' },
        { name: 'Greppbräda (Fretboard)', desc: 'Träskiktet på halsen där bandstavarna sitter.' },
        { name: 'Bandstavar (Frets)', desc: 'Metallstavar som delar upp halsen i halvtonsteg.' },
        { name: 'Stall (Bridge)', desc: 'Håller fast strängarna på kroppen och överför vibrationer.' },
        { name: 'Stämskruvar (Tuning pegs)', desc: 'Sitter på huvudet och används för att spänna eller lossa strängarna.' }
      ],
      masters: [
        { name: 'Jimi Hendrix', bio: 'Revolutionerade elgitarren med sin innovativa teknik och användning av feedback.', link: 'https://sv.wikipedia.org/wiki/Jimi_Hendrix' },
        { name: 'Andrés Segovia', bio: 'Etablerade gitarren som ett seriöst konsertinstrument inom klassisk musik.', link: 'https://sv.wikipedia.org/wiki/Andr%C3%A9s_Segovia' },
        { name: 'Django Reinhardt', bio: 'Skapade en helt ny stil av jazzgitarr trots en handskada.', link: 'https://sv.wikipedia.org/wiki/Django_Reinhardt' }
      ]
    },
    {
      id: 'piano',
      name: 'Piano',
      icon: <Keyboard size={24} />,
      history: 'Pianot uppfanns av Bartolomeo Cristofori i Florens runt år 1700. Cristofori ville skapa ett instrument som kunde spela både mjukt (piano) och starkt (forte), vilket inte var möjligt på cembalon där strängarna knäpptes. Genom att använda en mekanism med hammare som slår på strängarna föddes "pianofortet". Under 1800-talet utvecklades pianot till det stora instrument vi se idag, med gjutjärnsram för att tåla det enorma trycket från de spända strängarna.',
      parts: [
        { name: 'Tangenter (Keys)', desc: 'Spaken som pianisten trycker på för att aktivera mekaniken.' },
        { name: 'Hammare (Hammers)', desc: 'Filtklädda klubbor som slår på strängarna när en tangent trycks ner.' },
        { name: 'Strängar (Strings)', desc: 'Ståltrådar som vibrerar för att skapa ljudet.' },
        { name: 'Resonansbotten (Soundboard)', desc: 'En stor träskiva som förstärker ljudet från strängarna.' },
        { name: 'Pedaler (Pedals)', desc: 'Används för att förlänga tonen (sustain) eller dämpa den.' }
      ],
      masters: [
        { name: 'Ludwig van Beethoven', bio: 'En av de mest inflytelserika kompositörerna och pianisterna genom tiderna.', link: 'https://sv.wikipedia.org/wiki/Ludwig_van_Beethoven' },
        { name: 'Martha Argerich', bio: 'Känd för sin otroliga teknik och passionerade tolkningar av den klassiska repertoaren.', link: 'https://sv.wikipedia.org/wiki/Martha_Argerich' },
        { name: 'Thelonious Monk', bio: 'En av jazzens mest unika och nyskapande pianister och kompositörer.', link: 'https://sv.wikipedia.org/wiki/Thelonious_Monk' }
      ]
    },
    {
      id: 'bass',
      name: 'Bas',
      icon: <Music size={24} />,
      history: 'Elbasen uppfanns som ett svar på behovet av ett mer portabelt och ljudstarkt alternativ till kontrabasen. Leo Fender lanserade "Precision Bass" 1951, vilket var den första massproducerade elbasen. Namnet kom ifrån att den hade bandstavar, vilket gjorde det lättare att spela med precision jämfört med den bandlösa kontrabasen. Elbasen blev snabbt ryggraden i modern musik som rock, funk och R&B.',
      parts: [
        { name: 'Kropp (Body)', desc: 'Ofta gjord av solitt trä på elbasar för att ge tyngd och sustain.' },
        { name: 'Mikrofoner (Pickups)', desc: 'Elektromagneter som fångar upp strängarnas vibrationer.' },
        { name: 'Hals (Neck)', desc: 'Längre och kraftigare än på en gitarr för att klara de tjocka strängarna.' },
        { name: 'Stall (Bridge)', desc: 'Håller fast strängarna och gör det möjligt att justera stränghöjden.' },
        { name: 'Kontroller (Knobs)', desc: 'Används för att justera volym och tonfärg (diskant/bas).' }
      ],
      masters: [
        { name: 'Jaco Pastorius', bio: 'Betraktas som en av de mest virtuosa elbasisterna genom tiderna, känd för sitt spel på bandlös bas.', link: 'https://sv.wikipedia.org/wiki/Jaco_Pastorius' },
        { name: 'James Jamerson', bio: 'Den legendariska basisten bakom de flesta av Motowns största hits på 60-talet.', link: 'https://sv.wikipedia.org/wiki/James_Jamerson' },
        { name: 'Esperanza Spalding', bio: 'En modern mästare på både kontrabas och elbas som kombinerar jazz med pop och soul.', link: 'https://sv.wikipedia.org/wiki/Esperanza_Spalding' }
      ]
    }
  ];

  return (
    <div className="space-y-12 pb-20">
      <div className="space-y-4">
        <h2 className="text-4xl font-bold tracking-tight">Instrument-information</h2>
        <p className="text-gray-600 text-lg leading-relaxed max-w-3xl">
          Här hittar du fördjupad information om instrumentens historia, hur de är uppbyggda och några av de mest kända musikerna som har format hur vi spelar idag.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-16">
        {instruments.map((inst) => (
          <motion.div
            key={inst.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4 border-b border-gray-200 pb-4">
              <div className="w-14 h-14 bg-gray-900 text-white rounded-2xl flex items-center justify-center shadow-lg">
                {inst.icon}
              </div>
              <h3 className="text-3xl font-bold">{inst.name}</h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-emerald-600">Historia</h4>
                  <p className="text-gray-700 leading-relaxed text-lg">{inst.history}</p>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-emerald-600">Uppbyggnad & Funktion</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {inst.parts.map((part) => (
                      <div key={part.name} className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                        <p className="font-bold text-sm text-gray-900 mb-1">{part.name}</p>
                        <p className="text-xs text-gray-500 leading-relaxed">{part.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-emerald-600">Kända musiker</h4>
                  <div className="space-y-3">
                    {inst.masters.map((master) => (
                      <a 
                        key={master.name}
                        href={master.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block p-5 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-md transition-all group"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-bold text-gray-900">{master.name}</p>
                          <ExternalLink size={14} className="text-gray-400 group-hover:text-emerald-500 transition-colors" />
                        </div>
                        <p className="text-sm text-gray-500 leading-relaxed">{master.bio}</p>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default InformationSection;
