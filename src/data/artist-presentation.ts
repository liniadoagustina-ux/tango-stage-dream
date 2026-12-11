import { artists } from "./artists";

const presentation = [
  {
    heading: "Direction",
    members: [
      {
        slug: "leonardo-luizaga",
        role: "Gabino",
        responsibilities: "Direction, choreography, costumes",
        credit:
          'Youngest dancer of "Tango Pasión"; member of Juan Carlos Copes\' company; Best Dancer at the "Premios Carlos".',
      },
      {
        slug: "edgar-luizaga",
        role: "Charon",
        responsibilities: "Direction, aerial choreography",
        credit:
          'Trained in ballet at the "Teatro Colón" and in aerial arts at L\'Académie Fratellini, Paris.',
      },
    ],
  },
  {
    heading: "Dancers",
    members: [
      {
        slug: "maia-roldan",
        role: "Amanda",
        responsibilities: "Choreography",
        credit:
          'Dancer on Lali Espósito\'s "Soy" tour and in Wild Tango, London; Best Children\'s Choreography at the "Premios Hugo".',
      },
      {
        slug: "camila-alegre",
        role: "Co-Choreographer",
        credit:
          'World Champion of "Tango Escenario" and judge at the World and European Tango Championships.',
      },
      {
        slug: "ezequiel-lopez",
        role: "Co-Choreographer",
        credit:
          'World Champion of "Tango Escenario" and judge at the World and European Tango Championships.',
      },
      {
        slug: "evangelina-martinez",
        role: "Griseta",
        credit:
          'World Vice-Champion of "Tango Escenario", with a dance that bridges tango and folklore.',
      },
      {
        slug: "nelson-leiva",
        role: "Osvaldo",
        credit:
          'World Vice-Champion of "Tango Escenario", with a dance that bridges tango and folklore.',
      },
      {
        slug: "soledad-mangia",
        role: "Nocturna",
        credit: 'Champion of the "Festival Nacional de Cosquín" and dance partner of Julio Bocca.',
      },
      {
        slug: "fabrizio-munoz",
        role: "El Niño Bien",
        credit:
          'Part of a new generation of tango, with performances at "Rojo Tango" (Faena Hotel), "Café de los Angelitos" and "Señor Tango".',
      },
      {
        slug: "federica-tobares",
        role: "Ivone",
        credit:
          'Part of a new generation of tango, with performances at "Rojo Tango" (Faena Hotel), "Café de los Angelitos" and "Señor Tango".',
      },
      {
        slug: "sofia-orlando",
        role: "Esthercita",
        credit:
          'Part of the leading couple of Buenos Ayres Wine in South Korea and of the European tour of Luis Pereyra\'s "El Sonido de mi Tierra".',
      },
      {
        slug: "heber-mallorquin",
        role: "Charro",
        credit:
          'Part of the leading couple of Buenos Ayres Wine in South Korea and of the European tour of Luis Pereyra\'s "El Sonido de mi Tierra".',
      },
    ],
  },
  {
    heading: "Musicians",
    members: [
      {
        slug: "matias-rubino",
        role: "Musical direction, bandoneon",
        credit:
          'Member of Rodolfo Mederos\' "Orquesta Típica" and of Otros Aires, Tanghetto and Narcotango.',
      },
      {
        slug: "roberto-minondi",
        role: "Voice and guitar (El Tano)",
        credit:
          'Five years at "Esquina Carlos Gardel"; singer of the "Orquesta Típica Tanturi" and "Romántica Milonguera".',
      },
      {
        slug: "sergio-milman",
        role: "Piano",
        credit:
          'For twelve years, pianist, arranger and musical director of the "Orquesta Típica Percal".',
      },
      {
        slug: "luiza-anastasio",
        role: "Violin",
        credit: "Doctorate in Music, Federal University of Minas Gerais, Brazil.",
      },
      {
        slug: "patricio-cotella",
        role: "Double bass",
        credit: 'Trained in the "Orquesta Escuela de Tango" led by Emilio Balcarce.',
      },
      {
        slug: "franco-zilocchi",
        role: "Drums, music production",
        credit: "Sound engineer and music producer.",
      },
    ],
  },
  {
    heading: "Creative Team",
    members: [
      {
        slug: "ariel-ponce",
        role: "Lighting design",
        credit:
          'Nearly three decades in the theatres of "Avenida Corrientes", with shows such as "Stravaganza", Rent and Pretty Woman.',
      },
      {
        slug: "lucia-ohyama",
        role: "Production",
        credit: "Executive production and tour management.",
      },
      {
        slug: "adamantia-andrianou",
        role: "Social Media Manager",
        credit: "Degree in Theatre Studies; originally from Patras, Greece.",
      },
    ],
  },
];

export const artistGroups = presentation.map((group) => ({
  heading: group.heading,
  members: group.members.flatMap((member) => {
    const artist = artists.find((artist) => artist.slug === member.slug);
    return artist
      ? [
          {
            ...artist,
            role: member.role,
            responsibilities: "responsibilities" in member ? member.responsibilities : undefined,
            credit: member.credit,
            wide: "wide" in member ? member.wide : false,
          },
        ]
      : [];
  }),
}));

export type PresentedArtist = (typeof artistGroups)[number]["members"][number];
