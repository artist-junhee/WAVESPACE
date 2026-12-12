import type { GlobalTransmitterFacility } from '@/src/radio/globalFacilityTypes';

/**
 * Non-duplicate international broadcast transmitter facilities database
 * covering Germany, Austria, Europe, Asia, North America, South America, Oceania, and Africa.
 *
 * Primary sources:
 * - https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland
 * - https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich
 * - https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen
 * - Individual German & English Wikipedia transmitter facility articles + Wikidata cross-verification
 *
 * Strictly contains NO broadcast frequency, per-frequency ERP, or station-schedule fields.
 * Strictly excludes KR / JP / RU / existing shortwave_stations.ts facilities.
 */
export const GLOBAL_TRANSMITTER_FACILITIES: GlobalTransmitterFacility[] = [
  {
    "id": "gf-de-sender-grunten",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Grünten",
    "englishName": "Grünten transmitter",
    "localizedNames": {
      "en": "Grünten transmitter",
      "de": "Sender Grünten"
    },
    "locality": "Grünten",
    "lat": 47.553333,
    "lng": 10.317097,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Gr%C3%BCnten",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 94.5,
      "elevationMeters": 1670,
      "structureType": "Stahl (Turm)",
      "owner": "Bayerischer Rundfunk",
      "yearBuilt": 1951,
      "yearOperational": 1951,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Grünten auf dem Gipfelgrat des Übelhorn, der höchsten Erhebung des Grünten, ist ein 94,5 Meter hoher Sendeturm des Bayerischen Rundfunks (BR), der 1951 errichtet wurde. Ursprünglich war er 38 Meter hoch.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Sender_Gr%C3%BCnten.JPG/500px-Sender_Gr%C3%BCnten.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270233",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-rotenberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Rotenberg",
    "englishName": "Sender Rotenberg",
    "localizedNames": {
      "de": "Sender Rotenberg"
    },
    "locality": "Rotenberg bei Kaiserslautern",
    "lat": 49.459642,
    "lng": 7.771178,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Rotenberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "radio-mast",
      "structureHeightMeters": 120,
      "elevationMeters": 319,
      "structureType": "Stahl (Mast)",
      "owner": "Südwestrundfunk",
      "yearBuilt": 1951,
      "yearOperational": 1951,
      "operatingStatus": "inactive",
      "facilityDescription": "Der Sender Rotenberg ist eine Sendeeinrichtung des Südwestrundfunks auf dem 320 m hohen Vorderen Rotenberg, unmittelbar nördlich der Autobahn A 6 bei Kaiserslautern, ca. 100 Meter nördlich vom Standort des ersten…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Sender_Rotenberg.jpg/500px-Sender_Rotenberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q991693",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-schleptruper-egge",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Sender Schleptruper Egge",
    "englishName": "Schleptruper Egge transmitter",
    "localizedNames": {
      "en": "Schleptruper Egge transmitter",
      "de": "Sender Schleptruper Egge"
    },
    "locality": "Bramsche",
    "lat": 52.374586,
    "lng": 8.029953,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Schleptruper_Egge",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Bramsche-Engter 1"
      ],
      "facilityType": "radio-mast",
      "structureHeightMeters": 234,
      "elevationMeters": 147,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1968,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Funkturm_schleptruper_egge_01.jpg/500px-Funkturm_schleptruper_egge_01.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2176232",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-idar-oberstein-hillschied",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Idar-Oberstein-Hillschied",
    "englishName": "Sender Idar-Oberstein-Hillschied",
    "localizedNames": {
      "de": "Sender Idar-Oberstein-Hillschied"
    },
    "locality": "Idar-Oberstein",
    "lat": 49.68115,
    "lng": 7.328036,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Idar-Oberstein-Hillschied",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 507,
      "structureType": "Turm",
      "owner": "Südwestrundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Idar-Oberstein-Hillschied ist eine Sendeanlage für UKW-Hörfunk in Idar-Oberstein. Er befindet sich auf dem Gelände des Truppenübungsplatzes Baumholder südlich von Idar-Oberstein.",
      "wikidataId": "Q2270325",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-billwerder-moorfleet",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hamburg",
    "originalName": "Sender Billwerder-Moorfleet",
    "englishName": "Transmitter Hamburg-Billstedt",
    "localizedNames": {
      "en": "Transmitter Hamburg-Billstedt",
      "de": "Sender Billwerder-Moorfleet"
    },
    "locality": "Hamburg-Moorfleet",
    "lat": 53.519228,
    "lng": 10.102836,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Billwerder-Moorfleet",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 1,
      "structureType": "Anlage",
      "operator": "Norddeutscher Rundfunk",
      "owner": "Norddeutscher Rundfunk",
      "yearDecommissioned": 2016,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Billwerder-Moorfleet ist eine Sendeanlage des Norddeutschen Rundfunks im Hamburger Stadtteil Billwerder.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Sender_Billwerder-Moorfleet.jpg/500px-Sender_Billwerder-Moorfleet.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q879725",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-kolnturm",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Kölnturm",
    "englishName": "Cologne Tower",
    "localizedNames": {
      "en": "Cologne Tower",
      "de": "Kölnturm"
    },
    "locality": "Neustadt-Nord",
    "lat": 50.948067,
    "lng": 6.943056,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/K%C3%B6lnturm",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "structureHeightMeters": 148.5,
      "yearBuilt": 2001,
      "operatingStatus": "active",
      "facilityDescription": "Der Kölnturm (Eigenschreibweise KölnTurm) ist mit 148,1 Metern (165,5 Meter mit Antenne) das höchste Bürogebäude in Köln und nach dem Post Tower in Bonn das zweithöchste Hochhaus in Nordrhein-Westfalen. Er wurde in…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Koelnturm_20050129.jpg/500px-Koelnturm_20050129.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "http://www.koelnturm.de/en/",
      "wikidataId": "Q555142",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-boo-en",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Brandenburg",
    "originalName": "Sender Booßen",
    "englishName": "Sender Treplin",
    "localizedNames": {
      "en": "Sender Treplin",
      "de": "Sender Booßen"
    },
    "locality": "Treplin",
    "lat": 52.382811,
    "lng": 14.425831,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Boo%C3%9Fen",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 163,
      "elevationMeters": 100,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1994,
      "yearOperational": 1994,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Booßen ist ein Grundnetzsender der Deutschen Funkturm GmbH zur Ausstrahlung von Radio- und Fernsehsignalen. Er befindet sich trotz des Namens nicht auf der Gemarkung des Stadtteils Booßen der Stadt…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Sendemast_Treplin16092015_1.JPG/500px-Sendemast_Treplin16092015_1.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1680119",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-hoyerswerda-zei-ig",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen",
    "originalName": "Sender Hoyerswerda/Zeißig",
    "englishName": "Sender Hoyerswerda/Zeißig",
    "localizedNames": {
      "de": "Sender Hoyerswerda/Zeißig"
    },
    "locality": "Zeißig (Hoyerswerda)",
    "lat": 51.421056,
    "lng": 14.283794,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hoyerswerda%2FZei%C3%9Fig",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "radio-mast",
      "elevationMeters": 122,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1959,
      "yearOperational": 1961,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Hoyerswerda/Zeißig (auch Sender Hoyerswerda) ist eine Sendeanlage in der nördlichen Oberlausitz in Sachsen, die gegenwärtig zur Verbreitung von Hörfunkprogrammen und zur Signalübertragung im Mobilfunknetz…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Sendemast_Hoyerswerda_Zei%C3%9Fig.JPG/500px-Sendemast_Hoyerswerda_Zei%C3%9Fig.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270308",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-biedenkopf",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hessen",
    "originalName": "Sender Biedenkopf",
    "englishName": "Biedenkopf transmitter",
    "localizedNames": {
      "en": "Biedenkopf transmitter",
      "de": "Sender Biedenkopf"
    },
    "locality": "Berg Sackpfeife bei Weifenbach (Biedenkopf)",
    "lat": 50.951156,
    "lng": 8.532131,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Biedenkopf",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 210,
      "elevationMeters": 666,
      "structureType": "Stahl (Mast)",
      "owner": "Hessischer Rundfunk",
      "yearBuilt": 1982,
      "yearOperational": 1982,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Biedenkopf ist eine seit 1953 existierende Sendeanlage des Hessischen Rundfunks auf der Sackpfeife (673,3 m ü. NHN), einem Berg im Rothaargebirge auf der Grenze der Landkreise Waldeck-Frankenberg und…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Sackpfeife_2.jpg/500px-Sackpfeife_2.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1456003",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-dillberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Dillberg",
    "englishName": "Dillberg transmitter",
    "localizedNames": {
      "en": "Dillberg transmitter",
      "de": "Sender Dillberg"
    },
    "locality": "Dillberg bei Postbauer-Heng",
    "lat": 49.323,
    "lng": 11.381,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Dillberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "elevationMeters": 595,
      "structureType": "Anlage",
      "owner": "Bayerischer Rundfunk",
      "operatingStatus": "inactive",
      "facilityDescription": "Der Sender Dillberg befindet sich auf dem 595 Meter hohen Dillberg. Der Bayerische Rundfunk betreibt hier seit 1955 eine Sendeanlage, die anfangs für UKW, seit 1956 auch als Fernsehsender genutzt wird.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Dillberg8.jpg/500px-Dillberg8.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1485295",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-herzogstand",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Herzogstand",
    "englishName": "Sender Herzogstand",
    "localizedNames": {
      "de": "Sender Herzogstand"
    },
    "locality": "Berg Fahrenbergkopf bei Kochel am See",
    "lat": 47.606944,
    "lng": 11.316111,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Herzogstand",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 1620,
      "structureType": "Stahl (Anlage)",
      "owner": "Bayerischer Rundfunk, Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Herzogstand ist eine Sendeanlage, die sich auf dem Gipfel des 1.627 Meter hohen Fahrenbergkopfes, 900 Meter südöstlich des Gipfels des Herzogstandes befindet, in direkter Nähe zur Bergstation der…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Sender_Herzogstand_20082014.JPG/500px-Sender_Herzogstand_20082014.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270267",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-heidenheim",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Heidenheim",
    "englishName": "Sender Heidenheim",
    "localizedNames": {
      "en": "Sender Heidenheim",
      "de": "Sender Heidenheim"
    },
    "locality": "Heidenheim an der Brenz",
    "lat": 48.683331,
    "lng": 10.160089,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Heidenheim_(Schmittenberg)",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "radio-mast",
      "elevationMeters": 552,
      "structureType": "Beton/Stahlbeton (Mast)",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Heidenheim (Schmittenberg) ist ein Füllsender für Hörfunk. Er befindet sich etwa einen Kilometer nordöstlich der Innenstadt von Heidenheim an der Brenz auf dem bewaldeten Schmittenberg.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Sender_Heidenheim_%28Schmittenberg%29_1.JPG/500px-Sender_Heidenheim_%28Schmittenberg%29_1.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1697141",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-zwiefalten-donautal",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Zwiefalten (Donautal)",
    "englishName": "Sender Zwiefalten",
    "localizedNames": {
      "en": "Sender Zwiefalten",
      "de": "Sender Zwiefalten"
    },
    "locality": "Zwiefalten",
    "lat": 48.223575,
    "lng": 9.465161,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Zwiefalten_(Donautal)",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "radio-mast",
      "elevationMeters": 699,
      "structureType": "Stahl (Mast)",
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Sender_Zwiefalten_%28Donautal%29_I.JPG/500px-Sender_Zwiefalten_%28Donautal%29_I.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1604592",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-hoyerberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Hoyerberg",
    "englishName": "Hoyerberg transmitter",
    "localizedNames": {
      "en": "Hoyerberg transmitter",
      "de": "Sender Hoyerberg"
    },
    "locality": "Hoyren (Lindau (Bodensee))",
    "lat": 47.565447,
    "lng": 9.674178,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hoyerberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 48.5,
      "elevationMeters": 449,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Bayerischer Rundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Hoyerberg ist ein Rundfunksender in Lindau (Bodensee). Der Bayerische Rundfunk betreibt auf dem Hoyerberg…",
      "wikidataId": "Q1364368",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-flensburg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Schleswig-Holstein",
    "originalName": "Sender Flensburg",
    "englishName": "Flensburg-Engelsby transmitter",
    "localizedNames": {
      "en": "Flensburg-Engelsby transmitter",
      "de": "Sender Flensburg"
    },
    "locality": "Flensburg",
    "lat": 54.791839,
    "lng": 9.503394,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Flensburg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 215,
      "elevationMeters": 59,
      "structureType": "Stahl (Mast)",
      "operator": "Norddeutscher Rundfunk",
      "owner": "Norddeutscher Rundfunk",
      "yearBuilt": 1988,
      "yearOperational": 1990,
      "operatingStatus": "inactive",
      "facilityDescription": "Der Sender Flensburg ist eine Einrichtung zur Verbreitung von Rundfunk auf dem Fuchsberg am östlichen Stadtrand. Er wird vom Norddeutschen Rundfunk betrieben und verwendet als Antennenträger einen 215 Meter hohen,…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Sender-Flensburg-Hochkant2.jpg/500px-Sender-Flensburg-Hochkant2.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q871851",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-mainz-kastel",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Mainz-Kastel",
    "englishName": "Sender Mainz-Kastel",
    "localizedNames": {
      "en": "Sender Mainz-Kastel",
      "de": "Sender Mainz-Kastel"
    },
    "locality": "Mainz-Kastel (Wiesbaden)",
    "lat": 50.022558,
    "lng": 8.277069,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Mainz-Kastel",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "radio-mast",
      "structureHeightMeters": 170,
      "elevationMeters": 87,
      "structureType": "Stahl (Mast)",
      "owner": "Südwestrundfunk",
      "yearBuilt": 2013,
      "yearOperational": 2014,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Mainz-Kastel ist eine Sendeeinrichtung des Südwestrundfunks für UKW und DAB im Wiesbadener Stadtteil Mainz-Kastel. Der abgespannte Sendemast wurde 2013 erbaut und hat eine Höhe von 170 Metern.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/SenderMainz-Kastel2014-05-22.jpg/500px-SenderMainz-Kastel2014-05-22.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1727607",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-geyer",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen",
    "originalName": "Sender Geyer",
    "englishName": "Sender Geyer",
    "localizedNames": {
      "en": "Sender Geyer",
      "de": "Sender Geyer"
    },
    "locality": "Geyer",
    "lat": 50.622358,
    "lng": 12.870269,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Geyer",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Geyer 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 185.5,
      "elevationMeters": 738,
      "structureType": "Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1970,
      "yearOperational": 1973,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Geyer, die ehemalige Funksendestelle Geyerscher Wald, bei Geyer im sächsischen Erzgebirgskreis ist eine von 1972 bis 1973 errichtete Sendeanlage für Richtfunk, Mobilfunk, digitales Fernsehen (DVB-T),…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Sender_Geyer_2022.jpg/500px-Sender_Geyer_2022.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1489101",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-wannenberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Wannenberg",
    "englishName": "Sender Wannenberg",
    "localizedNames": {
      "en": "Sender Wannenberg",
      "de": "Sender Wannenberg"
    },
    "locality": "Wannenberg bei Hohentengen am Hochrhein",
    "lat": 47.602564,
    "lng": 8.407228,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Wannenberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 103,
      "elevationMeters": 677,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Südwestrundfunk",
      "yearBuilt": 1995,
      "yearOperational": 1995,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Sender_Wannenberg.jpg/500px-Sender_Wannenberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1515013",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-geislingen-an-der-steige-tegelberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Geislingen an der Steige (Tegelberg)",
    "englishName": "Sender Geislingen an der Steige",
    "localizedNames": {
      "de": "Sender Geislingen an der Steige"
    },
    "locality": "Berg Tegelberg bei Donzdorf",
    "lat": 48.63365,
    "lng": 9.83134,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Geislingen_an_der_Steige",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Geislingen 41"
      ],
      "facilityType": "radio-mast",
      "structureHeightMeters": 30,
      "elevationMeters": 660,
      "structureType": "Stahlrohr (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1964,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Geislingen an der Stiege ist ein Sendemast auf dem Tegelberg in Geislingen an der Steige. Er versorgt die Region Geislingen sowie einige Stadtteile Göppingens mit Hörfunk.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Sender_Geislingen_an_der_Steige.jpg/500px-Sender_Geislingen_an_der_Steige.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q15128319",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-krefeld",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Fernmeldeturm Krefeld",
    "englishName": "Fernmeldeturm Krefeld",
    "localizedNames": {
      "de": "Fernmeldeturm Krefeld"
    },
    "locality": "Krefeld",
    "lat": 51.336225,
    "lng": 6.600339,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Krefeld",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 103,
      "elevationMeters": 37,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Krefeld ist ein 103 Meter hoher, für die Öffentlichkeit nicht zugänglicher Fernmeldeturm. Er befindet sich im Krefelder Stadtteil Bockum.",
      "wikidataId": "Q1407080",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-passau",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Passau",
    "englishName": "Sender Passau",
    "localizedNames": {
      "de": "Sender Passau"
    },
    "locality": "Passau",
    "lat": 48.562831,
    "lng": 13.459086,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Passau",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 56,
      "elevationMeters": 389,
      "structureType": "Beton/Stahlbeton (Mast)",
      "owner": "Bayerischer Rundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Passau auf dem Kühberg in Passau ist eine Sendeanlage des Bayerischen Rundfunks. Er existiert seit Beginn der 1950er Jahre.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Sendeanlage_K%C3%BChberg_Passau.jpg/500px-Sendeanlage_K%C3%BChberg_Passau.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270495",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-rundfunksender-monschau",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Rundfunksender Monschau",
    "englishName": "Rundfunksender Monschau",
    "localizedNames": {
      "de": "Rundfunksender Monschau"
    },
    "locality": "Sankt-Michael-Gymnasium in Monschau",
    "lat": 50.556439,
    "lng": 6.236077,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Rundfunksender_Monschau",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "radio-mast",
      "structureType": "Mast",
      "owner": "Westdeutscher Rundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Rundfunksender Monschau ist eine Einrichtung zur Versorgung der Altstadt von Monschau, Nordrhein-Westfalen mit UKW-Hörfunkprogrammen. Monschau liegt tief im Tal der Rur und kann nur auf diese Weise mit den…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/St._Michael-Gymnasium%2C_Monschau_%283%29.jpg/500px-St._Michael-Gymnasium%2C_Monschau_%283%29.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q27948881",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-wittekindsberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Sender Wittekindsberg",
    "englishName": "Wittekindsberg transmitter",
    "localizedNames": {
      "en": "Wittekindsberg transmitter",
      "de": "Sender Wittekindsberg"
    },
    "locality": "Wittekindsberg bei Porta Westfalica",
    "lat": 52.24492,
    "lng": 8.899379,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Wittekindsberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "radio-mast",
      "elevationMeters": 248,
      "structureType": "Stahl (Mast)",
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Sender-Wittekindsberg_Porta-Westfalica.jpg/500px-Sender-Wittekindsberg_Porta-Westfalica.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270688",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-hoxter",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Fernmeldeturm Höxter",
    "englishName": "Fernmeldeturm Höxter",
    "localizedNames": {
      "en": "Fernmeldeturm Höxter",
      "de": "Fernmeldeturm Höxter"
    },
    "locality": "Neuhaus im Solling",
    "lat": 51.728294,
    "lng": 9.487464,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_H%C3%B6xter",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 90,
      "elevationMeters": 454,
      "structureType": "Turm",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1976,
      "yearOperational": 1976,
      "operatingStatus": "active",
      "facilityDescription": "Als Fernmeldeturm Höxter wird ein auf dem Berg Schrodhalbe im Solling stehender 90 Meter hoher Sendeturm bezeichnet. Die Bezeichnung bezieht sich auf den vorrangigen Zielort der Ausstrahlungen, nämlich Höxter.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Fernmeldeturm_H%C3%B6xter_%28QTH_Neuhaus_im_Solling%29.JPG/500px-Fernmeldeturm_H%C3%B6xter_%28QTH_Neuhaus_im_Solling%29.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407070",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-wilhelmshaven",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Fernmeldeturm Wilhelmshaven",
    "englishName": "Fernmeldeturm Wilhelmshaven",
    "localizedNames": {
      "en": "Fernmeldeturm Wilhelmshaven",
      "de": "Fernmeldeturm Wilhelmshaven"
    },
    "locality": "Wilhelmshaven",
    "lat": 53.523658,
    "lng": 8.104733,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Wilhelmshaven",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 88,
      "elevationMeters": 3,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Wilhelmshaven ist ein 88 Meter hoher, für die Öffentlichkeit nicht zugänglicher Fernmeldeturm. Er befindet sich im Stadtzentrum von Wilhelmshaven im Stadtteil Bant.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Fernmeldeturm_Wilhelmshaven.JPG/500px-Fernmeldeturm_Wilhelmshaven.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407122",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-visselhovede",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Sender Visselhövede",
    "englishName": "Sender Visselhövede",
    "localizedNames": {
      "de": "Sender Visselhövede"
    },
    "locality": "Visselhövede",
    "lat": 52.977306,
    "lng": 9.606733,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Visselh%C3%B6vede",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 167,
      "elevationMeters": 72,
      "structureType": "Stahl (Mast)",
      "owner": "Norddeutscher Rundfunk",
      "yearBuilt": 1974,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Visselhövede ist eine Sendeanlage für Hörfunk und Fernsehen. Sie befindet sich am Stadtrand von Visselhövede.",
      "wikidataId": "Q1386497",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-eyachtal",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Eyachtal",
    "englishName": "Sender Eyachtal",
    "localizedNames": {
      "de": "Sender Eyachtal"
    },
    "locality": "Berg Malesfelsen bei Ebingen",
    "lat": 48.254156,
    "lng": 8.973215,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Eyachtal",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 870,
      "structureType": "Beton (Turm)",
      "owner": "Südwestrundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Eyachtal ist eine Sendeanlage des Südwestrundfunks (ehemals Südwestfunk), die sich in ca. 860 Meter Höhe auf dem Malesfelsen südöstlich von Ebingen befindet.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Sender_Eyachtal_%28Albstadt-Ebingen%29.jpg/500px-Sender_Eyachtal_%28Albstadt-Ebingen%29.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q19946216",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-bad-mergentheim-loffelstelzen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Bad Mergentheim (Löffelstelzen)",
    "englishName": "Löffelstelzen radio transmitter",
    "localizedNames": {
      "en": "Löffelstelzen radio transmitter",
      "de": "Sender Bad Mergentheim (Löffelstelzen)"
    },
    "locality": "Löffelstelzen",
    "lat": 49.507408,
    "lng": 9.782433,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Bad_Mergentheim_(L%C3%B6ffelstelzen)",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "structureHeightMeters": 179,
      "elevationMeters": 365,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Südwestrundfunk",
      "yearBuilt": 1998,
      "yearOperational": 2000,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/MGHLoeffelstelzenSWR2.jpg/500px-MGHLoeffelstelzenSWR2.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270079",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-mannheim",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Fernmeldeturm Mannheim",
    "englishName": "Fernmeldeturm Mannheim",
    "localizedNames": {
      "en": "Fernmeldeturm Mannheim",
      "ja": "マンハイム通信塔",
      "zhCN": "曼海姆通讯塔",
      "zhTW": "曼海姆通訊塔",
      "de": "Fernmeldeturm Mannheim"
    },
    "address": "Hans-Reschke-Ufer",
    "locality": "Mannheim-Schwetzingerstadt/Oststadt",
    "lat": 49.486936,
    "lng": 8.492175,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Mannheim",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 217.8,
      "antennaHeightMeters": 129.5,
      "elevationMeters": 97,
      "antennaType": "21. Januar 2016",
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1973,
      "yearOperational": 1975,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Mannheim ist ein von den Architekten Heinle, Wischer und Partner geplanter und von 1973 bis 1975 zwischen dem Luisenpark und dem linken Ufer des Neckars errichteter, 217,8 Meter hoher Fernmeldeturm.…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Mannheim_-_Fernmeldeturm1.jpg/500px-Mannheim_-_Fernmeldeturm1.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1244227",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-diez-geisenberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Diez-Geisenberg",
    "englishName": "Sender Diez-Geisenberg",
    "localizedNames": {
      "de": "Sender Diez-Geisenberg"
    },
    "locality": "Diez",
    "lat": 50.368872,
    "lng": 8.012508,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Diez-Geisenberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 149,
      "structureType": "Turm",
      "owner": "Südwestrundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Diez-Geisenberg ist ein Füllsender des Südwestrundfunks (ehemals des Südwestfunks) für Hörfunk. Er befindet sich auf dem Geisenberg innerhalb des Stadtgebiets von Diez.",
      "wikidataId": "Q2270195",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-inselsberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Thüringen",
    "originalName": "Sender Inselsberg",
    "englishName": "Sender Inselsberg",
    "localizedNames": {
      "en": "Sender Inselsberg",
      "de": "Sender Inselsberg"
    },
    "locality": "Großer Inselsberg bei Bad Tabarz",
    "lat": 50.851458,
    "lng": 10.4654,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Inselsberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Tabarz 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 126.2,
      "elevationMeters": 909,
      "structureType": "Stahl (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1972,
      "yearOperational": 1974,
      "operatingStatus": "inactive",
      "facilityDescription": "Der Sender Inselsberg ist eine Sendeanlage für UKW und digitales Fernsehen auf dem Großen Inselsberg im Thüringer Wald mit zwei Sendetürmen, die 1939 und 1974 errichtet wurden. Es wird nur noch der 1974 errichtete…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Sender_Inselsberg.jpg/500px-Sender_Inselsberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270345",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-heide",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Schleswig-Holstein",
    "originalName": "Sender Heide",
    "englishName": "Sender Heide",
    "localizedNames": {
      "en": "Sender Heide",
      "de": "Sender Heide"
    },
    "locality": "Welmbüttel",
    "lat": 54.195467,
    "lng": 9.248333,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Heide",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 152,
      "elevationMeters": 66,
      "structureType": "Stahl (Mast)",
      "owner": "Norddeutscher Rundfunk",
      "yearBuilt": 1987,
      "yearOperational": 1987,
      "operatingStatus": "active",
      "facilityDescription": "In Welmbüttel befindet sich seit dem 20. Dezember 1952 der Sender Heide…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/2019-06-22_-_Sender_Heide0.jpg/500px-2019-06-22_-_Sender_Heide0.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1719815",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-stuttgarter-fernsehturm",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Stuttgarter Fernsehturm",
    "englishName": "Fernsehturm Stuttgart",
    "localizedNames": {
      "en": "Fernsehturm Stuttgart",
      "ja": "シュトゥットガルトテレビ塔",
      "zhCN": "斯图加特电视塔",
      "de": "Stuttgarter Fernsehturm"
    },
    "locality": "Stuttgart-Degerloch",
    "lat": 48.755757,
    "lng": 9.190172,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Stuttgarter_Fernsehturm",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "SWR Fernsehturm Stuttgart"
      ],
      "facilityType": "shortwave-transmitter",
      "structureHeightMeters": 216.6,
      "antennaHeightMeters": 138.2,
      "elevationMeters": 483,
      "structureType": "Beton/Stahlbeton (Fernseh)",
      "owner": "SWR",
      "yearBuilt": 1954,
      "yearOperational": 1956,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Stuttgarter_Fernsehturm6.jpg/500px-Stuttgarter_Fernsehturm6.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "https://www.fernsehturm-stuttgart.de/",
      "wikidataId": "Q14058",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-berliner-fernsehturm",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Berlin",
    "originalName": "Berliner Fernsehturm",
    "englishName": "Fernsehturm Berlin",
    "localizedNames": {
      "ko": "베를린 TV 타워",
      "en": "Fernsehturm Berlin",
      "ja": "ベルリンテレビ塔",
      "zhCN": "柏林电视塔",
      "zhTW": "柏林電視塔",
      "de": "Berliner Fernsehturm"
    },
    "locality": "Berlin",
    "lat": 52.520803,
    "lng": 13.40945,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Berliner_Fernsehturm",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Fernmeldeturm 32 (FMT 32)"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 368,
      "antennaHeightMeters": 216,
      "elevationMeters": 32,
      "antennaType": "Sommer 1997",
      "structureType": "Stahl/Stahlbeton (Fernseh)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1965,
      "yearOperational": 1969,
      "operatingStatus": "active",
      "facilityDescription": "Der Berliner Fernsehturm ist mit 368 Metern das höchste Bauwerk Deutschlands sowie der sechsthöchste Fernsehturm Europas. Der Fernsehturm befindet sich im Park am Fernsehturm im Berliner Ortsteil Mitte.",
      "officialWebsite": "https://tv-turm.de/",
      "wikidataId": "Q151356",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-weingarten-schussental",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Weingarten (Schussental)",
    "englishName": "Sender Weingarten",
    "localizedNames": {
      "en": "Sender Weingarten",
      "de": "Sender Weingarten (Schussental)"
    },
    "locality": "Berg",
    "lat": 47.808561,
    "lng": 9.585839,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Weingarten_(Schussental)",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "radio-mast",
      "structureHeightMeters": 74,
      "elevationMeters": 525,
      "structureType": "Beton/Stahlbeton (Mast)",
      "owner": "Südwestrundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Weingarten (Schussental) ist ein Füllsender des Südwestrundfunks (ehemals Südwestfunk) für Hörfunk. Er befindet sich oberhalb etwa zwei Kilometer westlich der Gemeinde Berg bei Ravensburg auf einer…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Sender_Weingarten.jpg/500px-Sender_Weingarten.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270581",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-augsburger-hotelturm",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Augsburger Hotelturm",
    "englishName": "Dorint Hotel Tower",
    "localizedNames": {
      "en": "Dorint Hotel Tower",
      "de": "Augsburger Hotelturm"
    },
    "locality": "Augsburg-Antonsviertel",
    "lat": 48.3594,
    "lng": 10.88585,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Augsburger_Hotelturm",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "structureHeightMeters": 115,
      "yearBuilt": 1972,
      "operatingStatus": "active",
      "facilityDescription": "Der Augsburger Hotelturm ist mit 115 m (einschließlich Antenne 167 m) das höchste Bauwerk im Raum Augsburg und eines der zehn höchsten Bauwerke in Bayern. Er steht im Antonsviertel unweit der Einmündung der…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Augsburg_Dorint-Novotel-Hotelturm_Maiskolben.jpg/500px-Augsburg_Dorint-Novotel-Hotelturm_Maiskolben.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q760541",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-bonn-venusberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Sender Bonn-Venusberg",
    "englishName": "Rundfunksender Bonn-Venusberg",
    "localizedNames": {
      "en": "Rundfunksender Bonn-Venusberg",
      "de": "Sender Bonn-Venusberg"
    },
    "locality": "Venusberg bei Bonn",
    "lat": 50.708067,
    "lng": 7.096673,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Bonn-Venusberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 180,
      "elevationMeters": 165,
      "antennaType": "2005",
      "structureType": "Stahl (Mast)",
      "owner": "Westdeutscher Rundfunk Köln",
      "yearBuilt": 1985,
      "yearOperational": 1985,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Bonn-Venusberg ist eine Sendeanlage des Westdeutschen Rundfunks für UKW, DAB, DVB-T und DVB-T2 HD auf dem Venusberg in Bonn. Der Rundfunksender Bonn-Venusberg verwendet als Sendeantenne einen 180 Meter…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Germany_Bonn_Radio_Tower.jpg/500px-Germany_Bonn_Radio_Tower.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1563439",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-gottelborner-hohe",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Saarland",
    "originalName": "Sender Göttelborner Höhe",
    "englishName": "Sender Göttelborner Höhe",
    "localizedNames": {
      "en": "Sender Göttelborner Höhe",
      "de": "Sender Göttelborner Höhe"
    },
    "locality": "Heusweiler",
    "lat": 49.340669,
    "lng": 7.015742,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_G%C3%B6ttelborner_H%C3%B6he",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 208,
      "elevationMeters": 437,
      "structureType": "Stahl (Mast)",
      "owner": "Saarländischer Rundfunk",
      "yearBuilt": 1959,
      "yearOperational": 1959,
      "operatingStatus": "active",
      "facilityDescription": "Auf der Göttelborner Höhe, nördlich von Saarbrücken auf der Gemarkung von Heusweiler-Wahlschied, befinden sich die Fernseh- und UKW-Grundnetzsender des Saarländischen Rundfunks. Es handelt sich um einen 208 Meter…",
      "wikidataId": "Q2270249",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-gelbelsee",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Gelbelsee",
    "englishName": "Gelbelsee transmitter",
    "localizedNames": {
      "en": "Gelbelsee transmitter",
      "de": "Sender Gelbelsee"
    },
    "locality": "Gelbelsee (Denkendorf)",
    "lat": 48.946406,
    "lng": 11.428764,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Gelbelsee",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 112,
      "elevationMeters": 539,
      "antennaType": "November 2008",
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Bayerischer Rundfunk",
      "yearBuilt": 1979,
      "yearOperational": 1979,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Gelbelsee ist eine Sendeanlage des Bayerischen Rundfunks in der Gemeinde Denkendorf im Landkreis Eichstätt im nördlichen Oberbayern. Er steht nahe an der A 9 zwischen Nürnberg und München in Sichtweite des…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Sender_Gelbelsee_2.jpg/500px-Sender_Gelbelsee_2.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1718480",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-gro-er-waldstein",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Großer Waldstein",
    "englishName": "Hof 1",
    "localizedNames": {
      "en": "Hof 1",
      "de": "Sender Großer Waldstein"
    },
    "locality": "Großer Waldstein bei Zell im Fichtelgebirge",
    "lat": 50.126794,
    "lng": 11.845194,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Gro%C3%9Fer_Waldstein",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "radio-mast",
      "structureHeightMeters": 100,
      "antennaHeightMeters": 30,
      "elevationMeters": 831,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1963,
      "yearOperational": 1964,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Großer Waldstein ist eine Sendeanlage auf dem Großen Waldstein, der von der Deutschen Funkturm, einer Tochtergesellschaft der Deutsche Telekom AG, betrieben wird. Im Oktober 1960 erfolgte der erste…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Waldstein_Sendeturm.JPG/500px-Waldstein_Sendeturm.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1346711",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-wurzberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hessen",
    "originalName": "Sender Würzberg",
    "englishName": "Würzberg transmitter",
    "localizedNames": {
      "en": "Würzberg transmitter",
      "de": "Sender Würzberg"
    },
    "locality": "Würzberg (Michelstadt)",
    "lat": 49.657644,
    "lng": 9.068961,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_W%C3%BCrzberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 113.5,
      "elevationMeters": 538,
      "structureType": "Stahl (Mast)",
      "yearBuilt": 1951,
      "yearOperational": 1951,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Wuerzberg-sender2.jpg/500px-Wuerzberg-sender2.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1558499",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-wittenberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen-Anhalt",
    "originalName": "Sender Wittenberg",
    "englishName": "Sender Wittenberg",
    "localizedNames": {
      "en": "Sender Wittenberg",
      "de": "Sender Wittenberg"
    },
    "locality": "Lutherstadt Wittenberg",
    "lat": 51.905011,
    "lng": 12.580733,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Wittenberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 186,
      "elevationMeters": 134,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Sender_Wittenberg_20190908_084107107_iOS.jpg/500px-Sender_Wittenberg_20190908_084107107_iOS.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270693",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sendeanlage-siegen-giersberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Sendeanlage Siegen-Giersberg",
    "englishName": "Sender Siegen-Giersberg",
    "localizedNames": {
      "de": "Sendeanlage Siegen-Giersberg"
    },
    "locality": "Giersberg bei Siegen",
    "lat": 50.884881,
    "lng": 8.040294,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Siegen-Giersberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 103,
      "elevationMeters": 354,
      "antennaType": "2021",
      "structureType": "Stahl (Mast)",
      "owner": "Westdeutscher Rundfunk Köln",
      "yearBuilt": 2001,
      "yearOperational": 2001,
      "operatingStatus": "active",
      "facilityDescription": "Die Sendeanlage Siegen-Giersberg, auch Sender Siegen genannt, ist eine Sendeanlage für Hörfunk und Fernsehen des Westdeutschen Rundfunks auf dem 358 Meter hohen Giersberg in Siegen, die 1950 in Betrieb ging. Die…",
      "wikidataId": "Q1288776",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-rostock-toitenwinkel",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Mecklenburg-Vorpommern",
    "originalName": "Sender Rostock-Toitenwinkel",
    "englishName": "Sender Rostock-Krummendorf",
    "localizedNames": {
      "en": "Sender Rostock-Krummendorf",
      "de": "Sender Rostock Krummendorf"
    },
    "locality": "Rostock-Krummendorf",
    "lat": 54.129459,
    "lng": 12.126515,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Rostock-Toitenwinkel",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 245.4,
      "elevationMeters": 4,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 2013,
      "yearOperational": 2014,
      "operatingStatus": "active",
      "facilityDescription": "Beim Sender Rostock-Toitenwinkel handelt es sich um einen Sendestandort der Deutschen Funkturm GmbH, welcher zur Verbreitung von digitalem Fernsehen (DVB-T2), analogem (UKW) und digitalem Rundfunk (DAB) eingesetzt…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Sender_Rostock-Toitenwinkel.jpg/500px-Sender_Rostock-Toitenwinkel.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q15128309",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-bremen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bremen",
    "originalName": "Fernmeldeturm Bremen",
    "englishName": "Bremen TV tower",
    "localizedNames": {
      "en": "Bremen TV tower",
      "de": "Fernmeldeturm Bremen"
    },
    "locality": "Bremen-Walle",
    "lat": 53.095728,
    "lng": 8.791867,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Bremen",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Bremer Fernsehturm",
        "Funkübertragungsstelle Bremen 38"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 235.7,
      "antennaHeightMeters": 108.2,
      "elevationMeters": 4,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1982,
      "yearOperational": 1986,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Bremen (offizielle Bezeichnung des Bremer Fernsehturms; intern: Funkübertragungsstelle Bremen 38) ist, ebenso wie der Fernmeldeturm Münster und der Friedrich-Clemens-Gerke-Turm in Cuxhaven, ein…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Fernmeldeturm_Bremen_%281%29.jpg/500px-Fernmeldeturm_Bremen_%281%29.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407028",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-coburg-eckardtsberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Coburg-Eckardtsberg",
    "englishName": "Coburg-Eckardtsberg transmitter",
    "localizedNames": {
      "en": "Coburg-Eckardtsberg transmitter",
      "de": "Sender Coburg-Eckardtsberg"
    },
    "locality": "Coburg",
    "lat": 50.253122,
    "lng": 10.984831,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Coburg-Eckardtsberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "structureHeightMeters": 68,
      "elevationMeters": 426,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Bayerischer Rundfunk",
      "yearBuilt": 1995,
      "yearOperational": 1995,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Coburg-Eckardtsberg ist eine Einrichtung des Bayerischen Rundfunks zur Verbreitung von UKW- und DAB auf den Eckardtsberg in Coburg. Vom 18.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Coburg-Sender-Eckardtsberg.jpg/500px-Coburg-Sender-Eckardtsberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1327894",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-hoher-bogen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Hoher Bogen",
    "englishName": "Hoher Bogen transmitter",
    "localizedNames": {
      "en": "Hoher Bogen transmitter",
      "de": "Sender Hoher Bogen"
    },
    "locality": "Hoher Bogen bei Rimbach",
    "lat": 49.249111,
    "lng": 12.890956,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hoher_Bogen",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Kötzting 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 72,
      "elevationMeters": 957,
      "antennaType": "Oktober 2006",
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Bayerischer Rundfunk",
      "yearBuilt": 1964,
      "yearOperational": 1965,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Hoher Bogen des Bayerischen Rundfunks in der Gemeinde Rimbach steht auf dem Burgstall (976 m), dem nordwestlichsten Gipfel des namensgebenden Höhenzugs Hoher Bogen. Die Sendeanlage dient zur Verbreitung…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Hoher_Bogen.jpg/500px-Hoher_Bogen.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270297",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-raichberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Raichberg",
    "englishName": "Raichberg Transmitter",
    "localizedNames": {
      "en": "Raichberg Transmitter",
      "de": "Sender Raichberg"
    },
    "locality": "Onstmettingen (Albstadt)",
    "lat": 48.305883,
    "lng": 8.992278,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Raichberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 137,
      "elevationMeters": 957,
      "structureType": "Stahl (Mast)",
      "owner": "Südwestrundfunk",
      "yearBuilt": 1971,
      "yearOperational": 1971,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Raichberg steht auf dem Raichberg auf der südwestlichen Schwäbischen Alb auf der Gemarkung des Albstädter Stadtteils Onstmettingen im Zollernalbkreis. Dort befindet sich seit 1950 ein Grundnetzsender des…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Raichberg_100731.jpg/500px-Raichberg_100731.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270529",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-wiederau",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen",
    "originalName": "Sender Wiederau",
    "englishName": "Wiederau transmitter",
    "localizedNames": {
      "en": "Wiederau transmitter",
      "de": "Sender Wiederau"
    },
    "locality": "Wiederau (Pegau)",
    "lat": 51.185,
    "lng": 12.28,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Wiederau",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "radio-mast",
      "structureHeightMeters": 212,
      "elevationMeters": 125,
      "structureType": "Stahl (Mast)",
      "yearBuilt": 1969,
      "yearOperational": 1970,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Wiederau_transmitter_2.jpg/500px-Wiederau_transmitter_2.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q869683",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-ismaning",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Ismaning",
    "englishName": "Ismaning radio transmitter",
    "localizedNames": {
      "en": "Ismaning radio transmitter",
      "ja": "イスマニング・ラジオ塔",
      "de": "Sender Ismaning"
    },
    "locality": "Ismaning",
    "lat": 48.25,
    "lng": 11.752,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Ismaning",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "elevationMeters": 481,
      "antennaType": "///1969, 2007",
      "structureType": "Beton/Eisen/Holz/Metall/Stahl/Aluminium/Stahlbeton/Stein/Sandstein (Anlage)",
      "owner": "Bayerischer Rundfunk",
      "yearDecommissioned": 1934,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Ismaning ist ein Rundfunksender des Bayerischen Rundfunks in Ismaning, einer Gemeinde nordöstlich von München. Die Sendeanlage dient zur analogen (UKW) und digitalen (DAB) Verbreitung von Hörfunk.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Sender_Ismaning.png/500px-Sender_Ismaning.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q880013",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-pfaffenberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Pfaffenberg",
    "englishName": "Pfaffenberg transmitter",
    "localizedNames": {
      "en": "Pfaffenberg transmitter",
      "de": "Sender Pfaffenberg"
    },
    "locality": "Pfaffenberg bei Bessenbach",
    "lat": 49.932811,
    "lng": 9.240836,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Pfaffenberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 176.1,
      "elevationMeters": 430,
      "structureType": "Stahlbeton (Turm)",
      "owner": "Bayerischer Rundfunk",
      "yearBuilt": 2007,
      "yearOperational": 2008,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Pfaffenberg ist eine Sendeanlage des Bayerischen Rundfunks für UKW und digitales Fernsehen (DVB-T) auf dem Pfaffenberg (Gemarkung Oberbessenbach).",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Sender_Pfaffenberg.jpg/500px-Sender_Pfaffenberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270505",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-otterndorf",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hamburg",
    "originalName": "Fernmeldeturm Otterndorf",
    "englishName": "Fernmeldeturm Otterndorf",
    "localizedNames": {
      "de": "Fernmeldeturm Otterndorf"
    },
    "locality": "Otterndorf",
    "lat": 53.809019,
    "lng": 8.883739,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Otterndorf",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 90,
      "elevationMeters": 3,
      "structureType": "Beton (Turm)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Otterndorf befindet sich am westlichen Stadtrand der Stadt Otterndorf, zehn Kilometer östlich von Cuxhaven. Der 90 Meter hohe Fernmeldeturm der Deutschen Funkturm ist ein Typenturm des Typs FMT 10.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Otterndorf_Sendeturm_01.jpg/500px-Otterndorf_Sendeturm_01.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q15110666",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-robel-woldzegarten",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Mecklenburg-Vorpommern",
    "originalName": "Sender Röbel-Woldzegarten",
    "englishName": "Sender Röbel-Woldzegarten",
    "localizedNames": {
      "de": "Sender Röbel-Woldzegarten"
    },
    "locality": "Woldzegarten (Leizen)",
    "lat": 53.396017,
    "lng": 12.463794,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_R%C3%B6bel-Woldzegarten",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 167,
      "elevationMeters": 118,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 2000,
      "yearOperational": 2000,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Woldzegarten_Sendemast_Sender_R%C3%B6bel-Woldzegarten_2009-08-31.jpg/500px-Woldzegarten_Sendemast_Sender_R%C3%B6bel-Woldzegarten_2009-08-31.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270553",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-oberbohringen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Oberböhringen",
    "englishName": "Sender Oberböhringen",
    "localizedNames": {
      "en": "Sender Oberböhringen",
      "de": "Sender Oberböhringen"
    },
    "locality": "Bad Überkingen-Oberböhringen",
    "lat": 48.618015,
    "lng": 9.78544,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Oberb%C3%B6hringen",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 50,
      "elevationMeters": 741,
      "antennaType": "Oktober 2009",
      "structureType": "Beton/Stahlbeton (Mast)",
      "owner": "Südwestrundfunk",
      "yearBuilt": 1951,
      "yearOperational": 1951,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Oberböhringen ist eine Sendeanlage des Südwestrundfunks (ehemals des Süddeutschen Rundfunks) zur Ausstrahlung von Hörfunkprogrammen.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Sender_Geislingen-Oberb%C3%B6hringen_1.JPG/500px-Sender_Geislingen-Oberb%C3%B6hringen_1.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270479",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-hemmingen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Sender Hemmingen",
    "englishName": "Hemmingen transmitter",
    "localizedNames": {
      "en": "Hemmingen transmitter",
      "de": "Sender Hemmingen"
    },
    "locality": "Hemmingen",
    "lat": 52.327678,
    "lng": 9.736758,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hemmingen",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 149.5,
      "elevationMeters": 54,
      "structureType": "Stahl (Mast)",
      "owner": "Norddeutscher Rundfunk",
      "yearBuilt": 2000,
      "yearOperational": 2000,
      "operatingStatus": "inactive",
      "facilityDescription": "Der Sender Hemmingen ist eine Sendeanlage des Norddeutschen Rundfunks für UKW-Rundfunk und Fernsehen in Hemmingen, einer Stadt in der Region Hannover. Bis Anfang 2015 strahlte er als ehemaliger Mittelwellensender auf…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Sender_Hemmingen_Wiese.jpg/500px-Sender_Hemmingen_Wiese.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1623688",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-schoneck",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen",
    "originalName": "Sender Schöneck",
    "englishName": "Sender Schöneck",
    "localizedNames": {
      "en": "Sender Schöneck",
      "de": "Sender Schöneck"
    },
    "locality": "Schöneck/Vogtl.",
    "lat": 50.40051,
    "lng": 12.35029,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Sch%C3%B6neck",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 96,
      "elevationMeters": 787,
      "structureType": "Stahl (Turm)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "inactive",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Sender_Sch%C3%B6neck-2024.jpg/500px-Sender_Sch%C3%B6neck-2024.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270589",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernsehturm-heidelberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Fernsehturm Heidelberg",
    "englishName": "Fernsehturm Heidelberg",
    "localizedNames": {
      "en": "Fernsehturm Heidelberg",
      "de": "Fernsehturm Heidelberg"
    },
    "locality": "Heidelberg",
    "lat": 49.403778,
    "lng": 8.728406,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernsehturm_Heidelberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen",
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Heidelberg"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "structureHeightMeters": 82,
      "elevationMeters": 566,
      "structureType": "Beton/Stahlbeton (Turm)",
      "yearBuilt": 1958,
      "yearOperational": 1958,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernsehturm Heidelberg ist ein Sendeturm des Südwestrundfunks (SWR) für Hörfunk und Fernsehen auf dem Königstuhl. Von der Anlage werden vier UKW-Hörfunkprogramme des SWR, zwei landesweite DAB-Ensembles der…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Heidelberg_Fernsehturm_2016-02-27-16-39-25.jpg/500px-Heidelberg_Fernsehturm_2016-02-27-16-39-25.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407296",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-helgoland",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Schleswig-Holstein",
    "originalName": "Sender Helgoland",
    "englishName": "Helgoland radio tower",
    "localizedNames": {
      "en": "Helgoland radio tower",
      "de": "Sender Helgoland"
    },
    "locality": "Helgoland",
    "lat": 54.180408,
    "lng": 7.883275,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Helgoland",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 113,
      "elevationMeters": 43,
      "structureType": "Stahl (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 2000,
      "yearOperational": 2000,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Helgoland ist ein 113 m hoher Sendeturm der Deutschen Telekom AG auf dem Oberland der Insel Helgoland. Die Stahlfachwerkkonstruktion mit dreieckigem Querschnitt wurde im Jahr 2000 errichtet.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Sender_Helgoland.png/500px-Sender_Helgoland.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270275",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-frankenwarte",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Frankenwarte",
    "englishName": "Frankenwarte",
    "localizedNames": {
      "en": "Frankenwarte",
      "de": "Frankenwarte"
    },
    "locality": "Würzburg",
    "lat": 49.780544,
    "lng": 9.906283,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Frankenwarte",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Würzburg 2"
      ],
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 359,
      "structureType": "Anlage",
      "owner": "Deutsche Funkturm, Bayerischer Rundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Die Frankenwarte ist ein Gelände auf dem südwestlich der Würzburger Innenstadt gelegenen Nikolausberg (Höhe 359 m ü. NN), das unter anderem einen 61 Hektar großen, um 1900 angelegten Park umfasst.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Frankenwarte_Aussichtsturm.jpg/500px-Frankenwarte_Aussichtsturm.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q975835",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-brocken",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen-Anhalt",
    "originalName": "Sender Brocken",
    "englishName": "Brocken Transmitter",
    "localizedNames": {
      "en": "Brocken Transmitter",
      "ja": "ブロッケン山の通信設備",
      "de": "Sendeanlagen auf dem Brocken"
    },
    "locality": "Berg Brocken bei Wernigerode",
    "lat": 51.800178,
    "lng": 10.614369,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sendeanlagen_auf_dem_Brocken",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 1125,
      "structureType": "Anlage",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Auf dem Brocken im Harz befinden sich umfangreiche Sendeanlagen, davon insgesamt 13 Rundfunksender: 10 Sender für analogen (UKW) und digitalen (DAB) Hörfunk und 3 Fernsehsender für die Ausstrahlung von…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Sendeturm_Brocken.jpg/500px-Sendeturm_Brocken.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2269992",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-olympiaturm",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Olympiaturm",
    "englishName": "Olympiaturm",
    "localizedNames": {
      "en": "Olympiaturm",
      "de": "Olympiaturm"
    },
    "address": "Spiridon-Louis-Ring 7",
    "locality": "München",
    "lat": 48.174444,
    "lng": 11.553611,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Olympiaturm",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 291.3,
      "antennaHeightMeters": 178,
      "elevationMeters": 508,
      "antennaType": "April 2005",
      "structureType": "Beton/Stahlbeton (Fernseh)",
      "owner": "Landeshauptstadt München",
      "yearBuilt": 1965,
      "yearOperational": 1968,
      "operatingStatus": "active",
      "facilityDescription": "Der Olympiaturm ist ein Fernsehturm in München und eines der Wahrzeichen der Landeshauptstadt und des namensgebenden Olympiaparks, in dessen östlichen Teil er steht. Mit 291 Metern ist er nach dem Nürnberger…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/M%C3%BCnchen_-_Olympiaturm_-_Gesamtansicht1.jpg/500px-M%C3%BCnchen_-_Olympiaturm_-_Gesamtansicht1.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q599148",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-heinrich-hertz-turm",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hamburg",
    "originalName": "Heinrich-Hertz-Turm",
    "englishName": "Heinrich Hertz Tower",
    "localizedNames": {
      "en": "Heinrich Hertz Tower",
      "ja": "ハインリヒ・ヘルツ塔",
      "de": "Heinrich-Hertz-Turm"
    },
    "locality": "Hamburg",
    "lat": 53.563056,
    "lng": 9.975833,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Heinrich-Hertz-Turm",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Hamburg 22"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 276.5,
      "antennaHeightMeters": 150,
      "elevationMeters": 24,
      "antennaType": "2004",
      "structureType": "Beton/Stahl/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1966,
      "yearOperational": 1968,
      "operatingStatus": "active",
      "facilityDescription": "Der Heinrich-Hertz-Turm ist ein 276,5 Meter hoher Fernsehturm in Hamburg-St. Pauli, der hauptsächlich der Abstrahlung von Rundfunk- und Fernsehprogrammen dient, als eines der Wahrzeichen der Stadt gilt und im…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Fernsehturm_Hamburg.jpg/500px-Fernsehturm_Hamburg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "https://www.hamburg.de/tourismus/sehenswuerdigkeiten/fernsehturm-323048",
      "wikidataId": "Q648375",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-schweriner-fernsehturm",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Mecklenburg-Vorpommern",
    "originalName": "Schweriner Fernsehturm",
    "englishName": "Schwerin TV tower",
    "localizedNames": {
      "en": "Schwerin TV tower",
      "de": "Schweriner Fernsehturm"
    },
    "locality": "Hamburger Allee 72–74, Schwerin",
    "lat": 53.592611,
    "lng": 11.457833,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Schweriner_Fernsehturm",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 118.5,
      "antennaHeightMeters": 60,
      "elevationMeters": 72,
      "antennaType": "1973 und 2025",
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1960,
      "yearOperational": 1964,
      "yearDecommissioned": 1994,
      "operatingStatus": "historical",
      "facilityDescription": "Der Schweriner Fernsehturm ist ein 118,5 Meter hoher Sendeturm in Stahlbetonbauweise (vormals 138 Meter) im Stadtteil Neu Zippendorf der mecklenburg-vorpommerschen Landeshauptstadt Schwerin.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Schwerin%2C_Dreesch%2C_Fernsehturm.jpg/500px-Schwerin%2C_Dreesch%2C_Fernsehturm.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2257120",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-ulm-kuhberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Ulm-Kuhberg",
    "englishName": "Sender Ulm-Kuhberg",
    "localizedNames": {
      "en": "Sender Ulm-Kuhberg",
      "de": "Sender Ulm-Kuhberg"
    },
    "address": "Am Hochsträß 12, 89081 Ulm",
    "locality": "Ulm",
    "lat": 48.381969,
    "lng": 9.948672,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Ulm-Kuhberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "radio-mast",
      "structureHeightMeters": 99,
      "elevationMeters": 584,
      "structureType": "Stahl (Mast)",
      "owner": "Südwestrundfunk",
      "yearBuilt": 1959,
      "yearOperational": 1960,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Ulm-Oberer_Kuhberg-2008-04-26-32.jpg/500px-Ulm-Oberer_Kuhberg-2008-04-26-32.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270632",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-berlin-schaferberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Berlin",
    "originalName": "Fernmeldeturm Berlin-Schäferberg",
    "englishName": "Fernmeldeturm Berlin",
    "localizedNames": {
      "en": "Fernmeldeturm Berlin",
      "de": "Fernmeldeturm Berlin-Schäferberg"
    },
    "locality": "Schäferberg in Berlin-Wannsee",
    "lat": 52.417467,
    "lng": 13.127679,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Berlin-Sch%C3%A4ferberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Berlin 3"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 212,
      "antennaHeightMeters": 101.6,
      "elevationMeters": 103,
      "antennaType": "2001",
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1961,
      "yearOperational": 1964,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Berlin-Schäferberg ist ein für die Öffentlichkeit nicht zugänglicher Fernmeldeturm auf dem 103 m ü. NHN hohen Schäferberg im Südwesten von Berlin (Ortsteil Wannsee, Bezirk Steglitz-Zehlendorf).",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Tower_From_the_Trees_%2827544918306%29.jpg/500px-Tower_From_the_Trees_%2827544918306%29.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407025",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-pforzheim-dillweissenstein",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Pforzheim-Dillweissenstein",
    "englishName": "Sender Pforzheim-Dillweissenstein",
    "localizedNames": {
      "de": "Sender Pforzheim-Dillweissenstein"
    },
    "locality": "Pforzheim",
    "lat": 48.871944,
    "lng": 8.683889,
    "coordinateAccuracy": "approximate",
    "coordinateSource": "de.wikipedia UKW List DMS",
    "verificationStatus": "partially-verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Pforzheim-Dillweissenstein",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Germany_adm_location_map.svg/500px-Germany_adm_location_map.svg.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q113488158",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-rheinturm",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Rheinturm",
    "englishName": "Rheinturm",
    "localizedNames": {
      "en": "Rheinturm",
      "ja": "ライン塔",
      "zhCN": "莱茵塔",
      "zhTW": "萊茵塔",
      "de": "Rheinturm"
    },
    "locality": "Düsseldorf-Hafen",
    "lat": 51.217953,
    "lng": 6.76165,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Rheinturm",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle 10"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 240.5,
      "antennaHeightMeters": 179.4,
      "elevationMeters": 37,
      "antennaType": "Oktober 2004",
      "structureType": "Beton/Stahlbeton (Fernseh)",
      "owner": "Deutsche Funkturm, Stadt Düsseldorf",
      "yearBuilt": 1979,
      "yearOperational": 1982,
      "operatingStatus": "active",
      "facilityDescription": "Der Rheinturm ist ein Fernsehturm in Düsseldorf. Mit 240,50 Metern ist er das höchste Bauwerk der Stadt und der zehnthöchste Fernsehturm in Deutschland.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Rheinturm_-_Gesamtansicht_vom_Medienhafen.jpg/500px-Rheinturm_-_Gesamtansicht_vom_Medienhafen.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "https://www.rheinturm.de/",
      "wikidataId": "Q679491",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-hoher-mei-ner",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hessen",
    "originalName": "Sender Hoher Meißner",
    "englishName": "Hoher Meissner transmitter",
    "localizedNames": {
      "en": "Hoher Meissner transmitter",
      "de": "Sender Hoher Meißner"
    },
    "locality": "Berg Hoher Meißner bei Hessisch Lichtenau",
    "lat": 51.2078,
    "lng": 9.84688,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hoher_Mei%C3%9Fner",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Hessisch Lichtenau 1"
      ],
      "facilityType": "historical-transmitter",
      "elevationMeters": 710,
      "structureType": "Anlage",
      "owner": "Hessischer Rundfunk, Deutsche Funkturm",
      "yearBuilt": 1952,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Hoher Meißner auf dem Hohen Meißner ist ein wichtiger Sendestandort des Hessischen Rundfunks (HR) für UKW und digitales Fernsehen (DVB-T) im Nordosten des Regierungsbezirks Kassel in Hessen.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Meissner_sendetuerme_wv_ds_06_2007.jpg/500px-Meissner_sendetuerme_wv_ds_06_2007.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1500078",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-peheim",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Sender Peheim",
    "englishName": "Peheim transmitter",
    "localizedNames": {
      "en": "Peheim transmitter",
      "de": "Sender Peheim"
    },
    "locality": "Peheim (Molbergen)",
    "lat": 52.888244,
    "lng": 7.849903,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Peheim",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 220,
      "elevationMeters": 43,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1967,
      "yearOperational": 1967,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Peheim ist eine Anlage der Deutsche Funkturm (DFMG) zur Verbreitung von UKW-Programmen (ehemals auch von Fernsehprogrammen) nordöstlich von Peheim. Die inkorrekterweise auch als Sender Cloppenburg…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Sender_Peheim.jpg/500px-Sender_Peheim.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q992512",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-stuttgarter-fernmeldeturm",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Stuttgarter Fernmeldeturm",
    "englishName": "Fernmeldeturm Stuttgart",
    "localizedNames": {
      "en": "Fernmeldeturm Stuttgart",
      "de": "Stuttgarter Fernmeldeturm"
    },
    "locality": "Berg Frauenkopf in Stuttgart-Ost",
    "lat": 48.763619,
    "lng": 9.205758,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Stuttgarter_Fernmeldeturm",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Stuttgart 7"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 192.4,
      "antennaHeightMeters": 33,
      "elevationMeters": 475,
      "antennaType": "3. April 2006",
      "structureType": "Metall/Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1969,
      "yearOperational": 1971,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Fernmeldeturm_Stuttgart.jpg/500px-Fernmeldeturm_Stuttgart.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q896195",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-burgsinn",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Burgsinn",
    "englishName": "Sender Burgsinn",
    "localizedNames": {
      "en": "Sender Burgsinn",
      "de": "Sender Burgsinn"
    },
    "locality": "Burgsinn",
    "lat": 50.149826,
    "lng": 9.667411,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Burgsinn",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 418,
      "structureType": "Anlage",
      "owner": "Bayerischer Rundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Burgsinn ist ein Füllsender des Bayerischen Rundfunks östlich von Burgsinn. Er verwendet als Antennenträger einen Fertigbetonturm.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Sendeturm_Burgsinn22112016.png/500px-Sendeturm_Burgsinn22112016.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q26822161",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-nottuln",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Sender Nottuln",
    "englishName": "Sender Nottuln",
    "localizedNames": {
      "en": "Sender Nottuln",
      "de": "Sender Nottuln"
    },
    "locality": "Nottuln",
    "lat": 51.965014,
    "lng": 7.359972,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Nottuln",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "WDR-Sender Münster-Baumberge"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 181.2,
      "elevationMeters": 178,
      "structureType": "Stahl (Mast)",
      "owner": "Westdeutscher Rundfunk Köln",
      "yearBuilt": 2005,
      "yearOperational": 2005,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Nottuln, offiziell WDR-Sender Münster-Baumberge genannt, ist eine Einrichtung des Westdeutschen Rundfunks zur Versorgung des Münsterlandes mit Hörfunk- und Fernsehprogrammen.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/20140412_123022_Luftbild_Westerberg%2C_Baumberge_%28DSC00306%29.jpg/500px-20140412_123022_Luftbild_Westerberg%2C_Baumberge_%28DSC00306%29.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270477",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-feldberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Feldberg",
    "englishName": "Sender Feldberg",
    "localizedNames": {
      "de": "Sender Feldberg"
    },
    "locality": "Feldberg, Gemeinde Feldberg",
    "lat": 47.872697,
    "lng": 8.005486,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Feldberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 82,
      "elevationMeters": 1481,
      "structureType": "Beton/Stahlbeton (Fernseh)",
      "owner": "Südwestrundfunk",
      "yearOperational": 1955,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Feldberg ist ein im Jahr 2003 in Betrieb genommener, 82 Meter hoher Fernsehturm in der Nähe des Feldberggipfels. Sein 45 Meter hoher Vorgängerbau, der von 1955 bis 2003 in Betrieb war, steht auf dem…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Feldberg_Fernsehturm_3959.jpg/500px-Feldberg_Fernsehturm_3959.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270224",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-harz-west",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Sender Harz-West",
    "englishName": "Harz-West transmitter",
    "localizedNames": {
      "en": "Harz-West transmitter",
      "de": "Sender Harz-West"
    },
    "locality": "Lerchenköpfe (Südkuppe), bei Torfhaus im Harz",
    "lat": 51.801521,
    "lng": 10.532278,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Harz-West",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "structureHeightMeters": 235,
      "elevationMeters": 821,
      "structureType": "Stahl (Mast)",
      "owner": "Norddeutscher Rundfunk",
      "yearBuilt": 1955,
      "yearOperational": 1955,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Harz-West ist ein Grundnetzsender des Norddeutschen Rundfunks (NDR) bei Torfhaus im Oberharz. Die vom NDR auch als Sender Torfhaus bezeichnete Anlage dient der Verbreitung der NDR-Hörfunkprogramme auf…",
      "wikidataId": "Q2270253",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-weinbiet",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Weinbiet",
    "englishName": "Transmitter Weinbiet",
    "localizedNames": {
      "en": "Transmitter Weinbiet",
      "de": "Sender Weinbiet"
    },
    "locality": "Neustadt an der Weinstraße",
    "lat": 49.37624,
    "lng": 8.1211,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Weinbiet",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 136,
      "elevationMeters": 554,
      "structureType": "Stahl (Mast)",
      "owner": "Südwestrundfunk",
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/2008-Mussbach-Weinbiet-116.jpg/500px-2008-Mussbach-Weinbiet-116.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1375915",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-aurich-popens",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Sender Aurich-Popens",
    "englishName": "Grundnetzsender Ostfriesland",
    "localizedNames": {
      "en": "Grundnetzsender Ostfriesland",
      "de": "Grundnetzsender Ostfriesland"
    },
    "locality": "Popens (Aurich)",
    "lat": 53.4616,
    "lng": 7.506922,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Aurich-Popens",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Grundnetzsender Ostfriesland"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 238,
      "elevationMeters": 6,
      "structureType": "Stahl (Mast)",
      "owner": "Norddeutscher Rundfunk",
      "yearBuilt": 1961,
      "yearOperational": 1961,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Aurich-Popens, im Volksmund Fernsehturm Aurich ist ein Grundnetzsender in Aurich-Popens und wird vom Norddeutschen Rundfunk betrieben. Er stellt die terrestrische Rundfunkgrundversorgung für TV (DVB-T) und…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Grundnetzsender_ostfriesland.jpg/500px-Grundnetzsender_ostfriesland.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1550591",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-haardtkopf",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Haardtkopf",
    "englishName": "Sender Haardtkopf",
    "localizedNames": {
      "de": "Sender Haardtkopf"
    },
    "locality": "Berg Haardtkopf bei Gornhausen",
    "lat": 49.845558,
    "lng": 7.054153,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Haardtkopf",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 658,
      "structureType": "Stahl (Turm)",
      "owner": "Südwestrundfunk",
      "yearBuilt": 2018,
      "yearOperational": 2019,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Haardtkopf ist ein 136 Meter hoher freistehender Sendeturm des Südwestrundfunks in Stahlfachwerkbauweise für UKW-Hörfunk und DAB.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Sendeanlage_Haardtkopf.jpg/500px-Sendeanlage_Haardtkopf.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1486315",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-nurnberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Fernmeldeturm Nürnberg",
    "englishName": "Fernmeldeturm Nürnberg",
    "localizedNames": {
      "en": "Fernmeldeturm Nürnberg",
      "zhTW": "紐倫堡電訊塔",
      "de": "Fernmeldeturm Nürnberg"
    },
    "locality": "Nürnberg",
    "lat": 49.425961,
    "lng": 11.038953,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_N%C3%BCrnberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Nürnberg"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 292.8,
      "antennaHeightMeters": 197,
      "elevationMeters": 318,
      "antennaType": "April 2005",
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1977,
      "yearOperational": 1980,
      "operatingStatus": "active",
      "facilityDescription": "Der Nürnberger Fernmeldeturm, der wegen seines eiförmigen Turmkorbes auch den Namen „Nürnberger Ei“ trägt, wurde zwischen 1977 und 1980 nach Plänen des Architekten Erwin Heinle erbaut. Tragwerksplaner war der…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Nuremberg_Aerial_Fernmeldeturm.JPG/500px-Nuremberg_Aerial_Fernmeldeturm.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q458405",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-lingen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Sender Lingen",
    "englishName": "Lingen transmitter",
    "localizedNames": {
      "en": "Lingen transmitter",
      "de": "Sender Lingen"
    },
    "locality": "Lingen (Ems)",
    "lat": 52.535039,
    "lng": 7.353167,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Lingen",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 227,
      "elevationMeters": 29,
      "structureType": "Stahl (Mast)",
      "owner": "Norddeutscher Rundfunk",
      "yearBuilt": 1962,
      "operatingStatus": "inactive",
      "facilityDescription": "Der Sender Lingen im Lingener Stadtteil Damaschke ist eine Einrichtung des Norddeutschen Rundfunks zur Verbreitung von Radioprogrammen im DAB+ und UKW-Bereich, sowie zur Ausstrahlung von Fernsehprogrammen. Er…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Sender_Lingen.JPG/500px-Sender_Lingen.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q257781",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-nordhelle",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Sender Nordhelle",
    "englishName": "Sender Nordhelle",
    "localizedNames": {
      "en": "Sender Nordhelle",
      "de": "Sender Nordhelle"
    },
    "locality": "Berg Nordhelle bei Herscheid",
    "lat": 51.148086,
    "lng": 7.7567,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Nordhelle",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 150,
      "elevationMeters": 669,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Westdeutscher Rundfunk Köln",
      "yearBuilt": 1984,
      "yearOperational": 1984,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Nordhelle nahe Herscheid (Märkischer Kreis, Nordrhein-Westfalen) auf der Nordhelle im Ebbegebirge ist eine Sendeanlage des Westdeutschen Rundfunks (WDR) für Radio und Fernsehen.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/WDR_Turm_Nordhelle.jpg/500px-WDR_Turm_Nordhelle.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1606359",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-steinkimmen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Sender Steinkimmen",
    "englishName": "Sender Steinkimmen",
    "localizedNames": {
      "de": "Sender Steinkimmen"
    },
    "locality": "Steinkimmen (Ganderkesee)",
    "lat": 53.043328,
    "lng": 8.458681,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Steinkimmen",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 285,
      "elevationMeters": 29,
      "structureType": "Stahl (Mast)",
      "owner": "Norddeutscher Rundfunk",
      "yearBuilt": 2016,
      "yearOperational": 2017,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/NDR_Sender_Steinkimmen_2025.jpg/500px-NDR_Sender_Steinkimmen_2025.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270600",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-helpterberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Mecklenburg-Vorpommern",
    "originalName": "Fernmeldeturm Helpterberg",
    "englishName": "Helpterberg radio tower",
    "localizedNames": {
      "en": "Helpterberg radio tower",
      "de": "Fernmeldeturm Helpterberg"
    },
    "locality": "Woldegk",
    "lat": 53.483586,
    "lng": 13.602283,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Helpterberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Woldegk 4"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 170.3,
      "elevationMeters": 151,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1981,
      "yearOperational": 1981,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Helpterberg ist ein 170 Meter hoher Sendeturm für UKW-Rundfunk und Fernsehen am Südwesthang der Helpter Berge in Woldegk in Mecklenburg-Vorpommern. Der für die Öffentlichkeit nicht zugängliche…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Woldegk_Sendeturm_Helpterberg_2011-05-06_181.JPG/500px-Woldegk_Sendeturm_Helpterberg_2011-05-06_181.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270743",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-rimberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hessen",
    "originalName": "Sender Rimberg",
    "englishName": "Rimberg transmitter",
    "localizedNames": {
      "en": "Rimberg transmitter",
      "de": "Sender Rimberg"
    },
    "locality": "Berg Rimberg bei Machtlos (Breitenbach am Herzberg)",
    "lat": 50.797394,
    "lng": 9.461219,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Rimberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 220,
      "elevationMeters": 571,
      "structureType": "Stahl (Mast)",
      "owner": "Hessischer Rundfunk",
      "yearBuilt": 1964,
      "yearOperational": 1964,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Rimberg ist eine Sendeanlage des Hessischen Rundfunks für UKW, DVB-T, Mobilfunk und Richtfunk auf dem Rimberg im hessischen Landkreis Hersfeld-Rotenburg. Der Sender wurde 1964 nach zweijähriger Bauzeit in…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Sender_Rimberg_2018.jpg/500px-Sender_Rimberg_2018.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270549",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sendeturm-hardberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hessen",
    "originalName": "Sendeturm Hardberg",
    "englishName": "Hardberg transmitter",
    "localizedNames": {
      "en": "Hardberg transmitter",
      "de": "Sender Hardberg"
    },
    "locality": "Hardberg bei Abtsteinach",
    "lat": 49.539767,
    "lng": 8.803647,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hardberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 135,
      "elevationMeters": 593,
      "structureType": "Stahl (Turm)",
      "owner": "Hessischer Rundfunk",
      "yearBuilt": 1988,
      "yearOperational": 1988,
      "operatingStatus": "active",
      "facilityDescription": "Der Sendeturm Hardberg ist ein auf dem Hardberg (Odenwald) bei Abtsteinach errichteter Sendeturm des Hessischen Rundfunks für UKW-Rundfunk und Richtfunk. Der 1988 in Stahlfachwerkbauweise errichtete Sendeturm…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Hardberg_seen_from_Abtsteinach_%283%29.JPG/500px-Hardberg_seen_from_Abtsteinach_%283%29.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270261",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-saarburg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Saarburg",
    "englishName": "Sender Saarburg",
    "localizedNames": {
      "de": "Sender Saarburg"
    },
    "locality": "Schoden",
    "lat": 49.628689,
    "lng": 6.613583,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Saarburg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 245,
      "elevationMeters": 483,
      "structureType": "Stahl (Mast)",
      "owner": "Südwestrundfunk",
      "yearBuilt": 1985,
      "yearOperational": 1986,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/SendemastSchoden.JPG/500px-SendemastSchoden.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1695509",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-ochsenkopf",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Ochsenkopf",
    "englishName": "Ochsenkopf Transmitter",
    "localizedNames": {
      "en": "Ochsenkopf Transmitter",
      "de": "Sender Ochsenkopf"
    },
    "locality": "Berg Ochsenkopf bei Warmensteinach",
    "lat": 50.030031,
    "lng": 11.80855,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Ochsenkopf",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 191.5,
      "elevationMeters": 1015,
      "antennaType": "2018",
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Bayerischer Rundfunk",
      "yearBuilt": 1958,
      "yearOperational": 1958,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Ochsenkopf ist ein 191,5 Meter hoher Fernsehturm in Stahlbetonbauweise, der sich seit 1958 auf dem Gipfel des Ochsenkopfes im Fichtelgebirge befindet. Von dem Sendemast werden analoges Radio (UKW),…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/2019_Sender_Ochsenkopf.jpg/500px-2019_Sender_Ochsenkopf.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270496",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-dannenberg-zernien",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Sender Dannenberg/Zernien",
    "englishName": "Sender Dannenberg/Zernien",
    "localizedNames": {
      "en": "Sender Dannenberg/Zernien",
      "de": "Sender Dannenberg/Zernien"
    },
    "locality": "Zernien",
    "lat": 53.065497,
    "lng": 10.897275,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Dannenberg%2FZernien",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 258,
      "elevationMeters": 104,
      "structureType": "Stahl (Mast)",
      "owner": "Norddeutscher Rundfunk",
      "yearBuilt": 1953,
      "yearOperational": 1953,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Dannenberg/Zernien ist eine Sendeanlage des Norddeutschen Rundfunks für UKW und TV (DVB-T) am östlichen Ortsrand von Zernien, direkt an der Bundesstraße 191 gelegen.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Sender_Dannenberg_Zernien_7675.jpg/500px-Sender_Dannenberg_Zernien_7675.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270184",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-calau",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Brandenburg",
    "originalName": "Fernmeldeturm Calau",
    "englishName": "Fernmeldeturm Calau",
    "localizedNames": {
      "de": "Fernmeldeturm Calau"
    },
    "locality": "Calau",
    "lat": 51.741881,
    "lng": 13.941964,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Calau",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Calau 2"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 184,
      "elevationMeters": 105,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1985,
      "yearOperational": 1987,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Calau ist ein Sendeturm für Fernseh- und Radioprogramme, Mobilfunk und Richtfunk in der südbrandenburgischen Stadt Calau. Er ging nach zweijähriger Bauzeit im April 1987 in Betrieb.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Fernmeldeturm_Calau.jpg/500px-Fernmeldeturm_Calau.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407034",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-bornberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Fernmeldeturm Bornberg",
    "englishName": "Fernmeldeturm Bornberg",
    "localizedNames": {
      "de": "Fernmeldeturm Bornberg"
    },
    "locality": "Bornberg bei Eßweiler",
    "lat": 49.561092,
    "lng": 7.54285,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Bornberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 151,
      "elevationMeters": 525,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Bornberg ist eine Sendeanlage für UKW auf dem Bornberg bei Eßweiler im Nordpfälzer Bergland. Der 151 Meter hohe Fernmeldeturm der Deutschen Funkturm wurde als Typenturm (FMT 16) erbaut.",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/0/01/Fernmeldeturm_Bornberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "wikidataId": "Q1407024",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-morsum",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Schleswig-Holstein",
    "originalName": "Sender Morsum",
    "englishName": "Sender Morsum",
    "localizedNames": {
      "en": "Sender Morsum",
      "de": "Sender Morsum"
    },
    "locality": "Morsum (Sylt)",
    "lat": 54.871881,
    "lng": 8.469789,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Morsum",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "structureHeightMeters": 80,
      "elevationMeters": 7,
      "structureType": "Stahl (Turm)",
      "owner": "Norddeutscher Rundfunk",
      "yearBuilt": 1991,
      "yearOperational": 1991,
      "operatingStatus": "active",
      "facilityDescription": "Im Ortsteil Morsum der Gemeinde Sylt auf Sylt betreibt der NDR eine Sendeanlage für den Radioempfang auf UKW. Als Antennenträger wird ein 80 Meter hoher freistehender Stahlfachwerkturm verwendet, der im Jahr 1991…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Sylt_Sender_Morsum.jpg/500px-Sylt_Sender_Morsum.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270450",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-eifel",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Eifel",
    "englishName": "Eifel Transmitter",
    "localizedNames": {
      "en": "Eifel Transmitter",
      "de": "Sender Eifel"
    },
    "locality": "Scharteberg bei Kirchweiler",
    "lat": 50.21875,
    "lng": 6.750642,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Eifel",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 302,
      "antennaHeightMeters": 281,
      "elevationMeters": 676,
      "structureType": "Stahl (Mast)",
      "owner": "Südwestrundfunk",
      "yearBuilt": 1985,
      "yearOperational": 1985,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Eifel ist eine Sendeeinrichtung des Südwestrundfunks (SWR) für UKW-Hörfunk und Fernsehen bei Kirchweiler in der Eifel. Der 302 Meter hohe abgespannte Stahlfachwerkmast befindet sich auf dem Scharteberg im…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Eifel_Transmitter.jpg/500px-Eifel_Transmitter.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1592796",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-gera",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Thüringen",
    "originalName": "Fernmeldeturm Gera",
    "englishName": "Sender Gera",
    "localizedNames": {
      "en": "Sender Gera",
      "de": "Fernmeldeturm Gera"
    },
    "locality": "Gera",
    "lat": 50.918453,
    "lng": 12.075997,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Gera",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Gera 11"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 127,
      "elevationMeters": 289,
      "structureType": "Turm",
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Gera ist ein 127 Meter hoher Fernmeldeturm der Deutschen Telekom AG nördlich der A4 im Geraer Ortsteil Roschütz. Der Fernmeldeturm Gera war ursprünglich ein freistehender Stahlbetonturm.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Fernmeldeturm_Gera.JPG/500px-Fernmeldeturm_Gera.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407045",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-aalen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Aalen",
    "englishName": "transmitter Aalen",
    "localizedNames": {
      "en": "transmitter Aalen",
      "de": "Sender Aalen"
    },
    "locality": "Aalen",
    "lat": 48.860828,
    "lng": 10.137419,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Aalen",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Aalen Braunenberg"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 139,
      "antennaHeightMeters": 62,
      "elevationMeters": 722,
      "antennaType": "Juli 2008",
      "structureType": "Metall/Beton/Stahlbeton (Turm)",
      "owner": "SWR Media Services",
      "yearBuilt": 1951,
      "yearOperational": 1951,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Aalen ist ein Grundnetzsender des Südwestrundfunks (SWR) für Fernsehen und Hörfunk. Er befindet sich im Ostalbkreis östlich des Aalener Stadtteils Wasseralfingen auf der Erhebung Flexner südöstlich des…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/AALEN_-_Fernseh-_und_Radioturm.jpg/500px-AALEN_-_Fernseh-_und_Radioturm.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270055",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-bingen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Bingen",
    "englishName": "Sender Bingen",
    "localizedNames": {
      "de": "Sender Bingen"
    },
    "locality": "Rochusberg bei Bingen am Rhein",
    "lat": 49.958983,
    "lng": 7.900806,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Bingen",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 242,
      "structureType": "Anlage",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Bingen ist eine Sendeanlage (kurz Sender) für Hörfunk, die sich auf dem 242 Meter hohen Rochusberg, der höchsten Erhebung der Stadt Bingen am Rhein, befindet. Der Sendestandort befindet sich zwar in…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Sender_Bingen_und_Kaiser-Friedrich-Turm.jpg/500px-Sender_Bingen_und_Kaiser-Friedrich-Turm.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270112",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-frohser-berg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen-Anhalt",
    "originalName": "Sender Frohser Berg",
    "englishName": "Sender Frohser Berg",
    "localizedNames": {
      "de": "Sender Frohser Berg Schönebeck Elbe"
    },
    "locality": "Frohser Berg bei Schönebeck (Elbe)",
    "lat": 52.036583,
    "lng": 11.665528,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Frohser_Berg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Magdeburg 10"
      ],
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 104,
      "structureType": "Beton/Stahlbeton (Anlage)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Frohser Berg befindet sich im Stadtteil Frohse der Stadt Schönebeck (Elbe) in Sachsen-Anhalt. Er wird für Rundfunkprogramme und Fernmeldedienste genutzt.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Frohser_Berg_Sendeanlagen.JPG/500px-Frohser_Berg_Sendeanlagen.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270585",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-florianturm",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Florianturm",
    "englishName": "Florianturm",
    "localizedNames": {
      "en": "Florianturm",
      "de": "Florianturm"
    },
    "locality": "Dortmund",
    "lat": 51.4966,
    "lng": 7.4766,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Florianturm",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Dortmund 3",
        "FuÜSt Dortmund 3"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 208.6,
      "elevationMeters": 124,
      "structureType": "Beton/Stahlbeton (Turm)",
      "operator": "Deutsche Funkturm",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1958,
      "yearOperational": 1959,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Dortmund_-_PW-Phoenixpark_%2B_Florianturm_02_ies.jpg/500px-Dortmund_-_PW-Phoenixpark_%2B_Florianturm_02_ies.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q450812",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-kiel",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Schleswig-Holstein",
    "originalName": "Sender Kiel",
    "englishName": "Sender Kiel",
    "localizedNames": {
      "en": "Sender Kiel",
      "de": "Sender Kiel"
    },
    "locality": "Kronshagen",
    "lat": 54.3327,
    "lng": 10.068,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Kiel",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 26,
      "structureType": "Anlage",
      "owner": "Norddeutscher Rundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der NDR-Sender Kiel ist eine Sendeeinrichtung des Norddeutschen Rundfunks für UKW-Rundfunk und DAB+, bis 2004 auch für Mittelwelle und TV.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Sender-Kronshagen001-Edit.jpg/500px-Sender-Kronshagen001-Edit.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270358",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-ulm-ermingen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Ulm-Ermingen",
    "englishName": "Fernmeldeturm Ulm-Ermingen",
    "localizedNames": {
      "en": "Fernmeldeturm Ulm-Ermingen",
      "de": "Sender Ulm-Ermingen"
    },
    "address": "Ilpertshau 1, 89081 Ulm",
    "locality": "Ermingen (Ulm)",
    "lat": 48.390347,
    "lng": 9.895706,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Ulm-Ermingen",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Ulm 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 154.6,
      "antennaHeightMeters": 43,
      "elevationMeters": 640,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1963,
      "yearOperational": 1964,
      "operatingStatus": "active",
      "wikidataId": "Q1770442",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-reichenau",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Reichenau",
    "englishName": "Sender Reichenau",
    "localizedNames": {
      "en": "Sender Reichenau",
      "de": "Sender Reichenau (Ermatingen)"
    },
    "locality": "Reichenau",
    "lat": 47.689486,
    "lng": 9.070164,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Reichenau_(Ermatingen)",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "formerNames": [
        "Sender Ermatingen"
      ],
      "facilityType": "radio-mast",
      "elevationMeters": 420,
      "structureType": "Stahl (Mast)",
      "owner": "Swisscom Broadcast",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Reichenau (Ermatingen) ist ein Füllsender der Swisscom Broadcast für Hörfunk. Obwohl es sich um einen Sender eines Schweizer Dienstleisters handelt, befindet er sich auf dem Gebiet der deutschen…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Sender_Reichenau_%28Ermatingen%29.jpg/500px-Sender_Reichenau_%28Ermatingen%29.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270531",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-hamburg-lohbrugge",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hamburg",
    "originalName": "Fernmeldeturm Hamburg-Lohbrügge",
    "englishName": "Fernmeldeturm Hamburg-Lohbrügge",
    "localizedNames": {
      "en": "Fernmeldeturm Hamburg-Lohbrügge",
      "de": "Fernmeldeturm Hamburg-Lohbrügge"
    },
    "locality": "Hamburg-Lohbrügge",
    "lat": 53.499581,
    "lng": 10.190611,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Hamburg-Lohbr%C3%BCgge",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 138.5,
      "elevationMeters": 41,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1987,
      "yearOperational": 1987,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Hamburg-Lohbrügge steht im Bezirk Bergedorf und ist ein so genannter Typenturm (FMT 16). Er überragt mit 138,5 Metern das Waldgebiet Sander Tannen in Hamburg-Lohbrügge und steht ca.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Fmt_lohbruegge_ccb.jpg/500px-Fmt_lohbruegge_ccb.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1259721",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-europaturm",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hessen",
    "originalName": "Europaturm",
    "englishName": "Europaturm",
    "localizedNames": {
      "ko": "유로파투름",
      "en": "Europaturm",
      "zhCN": "欧罗巴塔",
      "zhTW": "歐羅巴塔",
      "de": "Europaturm"
    },
    "locality": "Frankfurt-Bockenheim",
    "lat": 50.1353,
    "lng": 8.654681,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Europaturm",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Frankfurt 16"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 337.5,
      "antennaHeightMeters": 227,
      "elevationMeters": 119,
      "antennaType": "2004",
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1974,
      "yearOperational": 1979,
      "operatingStatus": "active",
      "facilityDescription": "Der Europaturm ist ein Fernmeldeturm in Frankfurt am Main. Er ist mit 337,5 m Höhe nach dem Berliner Fernsehturm der zweithöchste Deutschlands.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Frankfurt_Am_Main-Europaturm-Ansicht_vom_Messeturm-20130525.jpg/500px-Frankfurt_Am_Main-Europaturm-Ansicht_vom_Messeturm-20130525.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q701496",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-waldshut",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Waldshut",
    "englishName": "Sender Waldshut",
    "localizedNames": {
      "en": "Sender Waldshut",
      "de": "Sender Waldshut"
    },
    "locality": "Waldshut (Waldshut-Tiengen)",
    "lat": 47.620797,
    "lng": 8.226844,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Waldshut",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "radio-mast",
      "elevationMeters": 434,
      "structureType": "Stahl (Mast)",
      "owner": "Südwestrundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Waldshut ist ein Füllsender des Südwestrundfunks (ehemals des Südwestfunks) für Hörfunk. Er befindet sich auf dem Aarberg direkt neben dem Bergfriedhof Waldshut in Sichtweite zur Bundesstraße 34, etwa drei…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Sender_Waldshut.jpg/500px-Sender_Waldshut.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1625131",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-bungsberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Schleswig-Holstein",
    "originalName": "Sender Bungsberg",
    "englishName": "Bungsberg transmitter",
    "localizedNames": {
      "en": "Bungsberg transmitter",
      "de": "Sender Bungsberg"
    },
    "locality": "Bungsberg bei Schönwalde",
    "lat": 54.217286,
    "lng": 10.718825,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Bungsberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 249,
      "elevationMeters": 130,
      "structureType": "Stahl (Mast)",
      "owner": "Norddeutscher Rundfunk",
      "yearBuilt": 2004,
      "yearOperational": 2004,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Bungsberg befindet sich rund 750 Meter nordnordwestlich des Bungsberges. Sein Antennenmast ist 249 Meter hoch, wurde 2004 errichtet und hat die Form eines abgespannten Stahlfachwerkmastes.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Bungsberg_16.jpg/500px-Bungsberg_16.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1610973",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-donnersberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Donnersberg",
    "englishName": "Sender Donnersberg",
    "localizedNames": {
      "en": "Sender Donnersberg",
      "de": "Sender Donnersberg"
    },
    "locality": "Donnersberg bei Dannenfels",
    "lat": 49.62461,
    "lng": 7.92368,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Donnersberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 204.8,
      "elevationMeters": 671,
      "antennaType": "2007",
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Südwestrundfunk",
      "yearBuilt": 1961,
      "yearOperational": 1962,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Donnersberg ist eine Sendeanlage des Südwestrundfunks (SWR) auf dem Donnersberg im rheinland-pfälzischen Donnersbergkreis. Er dient als Grundnetzsender für UKW-Rundfunk und DAB+ sowie Fernsehen (DVB-T).",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/SenderDonnersberg-Panorama.jpg/500px-SenderDonnersberg-Panorama.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270200",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-linz-am-rhein",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Linz am Rhein",
    "englishName": "Sender Linz am Rhein",
    "localizedNames": {
      "en": "Sender Linz am Rhein",
      "de": "Sender Linz am Rhein"
    },
    "locality": "Sankt Katharinen",
    "lat": 50.577,
    "lng": 7.3403,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Linz_am_Rhein",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 156,
      "elevationMeters": 363,
      "structureType": "Anlage",
      "owner": "Südwestrundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Linz am Rhein ist eine 1955 errichtete Sendeanlage des Südwestrundfunks (ehemals Südwestfunks) für UKW- und DAB-Hörfunk sowie DVB-T in Ginsterhahn (Ortsgemeinde St. Katharinen) bei Linz am Rhein.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/SWR_Sender.jpg/500px-SWR_Sender.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270412",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-witthoh",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Witthoh",
    "englishName": "Transmitter Witthoh",
    "localizedNames": {
      "en": "Transmitter Witthoh",
      "de": "Sender Witthoh"
    },
    "locality": "Emmingen-Liptingen",
    "lat": 47.936017,
    "lng": 8.826781,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Witthoh",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 117.3,
      "elevationMeters": 862,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Südwestrundfunk",
      "yearBuilt": 1986,
      "yearOperational": 1986,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Sender_Witthoh.jpg/500px-Sender_Witthoh.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270697",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-hohenpei-enberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Hohenpeißenberg",
    "englishName": "Sender Hohenpeißenberg",
    "localizedNames": {
      "en": "Sender Hohenpeißenberg",
      "de": "Sender Hohenpeißenberg"
    },
    "locality": "Hohenpeißenberg",
    "lat": 47.801105,
    "lng": 11.02458,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hohenpei%C3%9Fenberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 158.8,
      "elevationMeters": 936,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1978,
      "yearOperational": 1978,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Hohenpeißenberg ist eine Rundfunksendeanlage auf dem Hohen Peißenberg (Landkreis Weilheim-Schongau). Der Sender gehört nicht – wie oft angenommen – dem Bayerischen Rundfunk, sondern der Deutschen Funkturm…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/FernsehturmHpbgVonWest.JPG/500px-FernsehturmHpbgVonWest.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270294",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-langenbrand",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Langenbrand",
    "englishName": "Nordschwarzwaldturm",
    "localizedNames": {
      "en": "Nordschwarzwaldturm",
      "de": "Sender Langenbrand"
    },
    "locality": "Langenbrand",
    "lat": 48.807742,
    "lng": 8.624289,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Langenbrand",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Schömberg/Calw 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 143,
      "elevationMeters": 707,
      "structureType": "Stahl (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1964,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Langenbrand ist ein 143 Meter hoher Rundfunk- und Richtfunkturm der Deutschen Telekom AG im Schömberger Ortsteil Langenbrand im Landkreis Calw, etwa 500 Meter nordöstlich des höchsten Punktes der…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Nordschwarzwaldturm_08072013.JPG/500px-Nordschwarzwaldturm_08072013.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q595262",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-hohe-linie",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Hohe Linie",
    "englishName": "Hohe Linie transmitter",
    "localizedNames": {
      "en": "Hohe Linie transmitter",
      "de": "Sender Hohe Linie"
    },
    "locality": "Tegernheim",
    "lat": 49.039681,
    "lng": 12.1716,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hohe_Linie",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 165,
      "elevationMeters": 475,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Bayerischer Rundfunk",
      "yearBuilt": 1997,
      "yearOperational": 1998,
      "operatingStatus": "active",
      "facilityDescription": "Hohe Linie ist die Bezeichnung des Senders für UKW-Rundfunk und TV nordöstlich von Regensburg auf dem 475 Meter hohen Keilberg im Gemeindegebiet von Tegernheim. Der Sender Hohe Linie besteht seit 1953.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Sender_Hohe_Linie_bei_Nacht.jpg/500px-Sender_Hohe_Linie_bei_Nacht.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270289",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-zircon-tower",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hessen",
    "originalName": "Zircon Tower",
    "englishName": "Zircon Tower",
    "localizedNames": {
      "en": "Zircon Tower",
      "de": "Zircon Tower"
    },
    "locality": "Wiesbaden",
    "lat": 50.073022,
    "lng": 8.255198,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Zircon_Tower",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "structureHeightMeters": 70,
      "yearBuilt": 1973,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Zircon_Tower%2C_Wiesbaden_%2820260704-P1270096%29.jpg/500px-Zircon_Tower%2C_Wiesbaden_%2820260704-P1270096%29.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q23826173",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-cuxhaven",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Sender Cuxhaven",
    "englishName": "Cuxhaven transmitter",
    "localizedNames": {
      "en": "Cuxhaven transmitter",
      "de": "Sender Cuxhaven"
    },
    "locality": "Cuxhaven",
    "lat": 53.833722,
    "lng": 8.648311,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Cuxhaven",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "radio-mast",
      "structureHeightMeters": 116.5,
      "elevationMeters": 30,
      "structureType": "Stahl (Mast)",
      "owner": "Norddeutscher Rundfunk",
      "yearBuilt": 1961,
      "yearOperational": 1961,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Cuxhaven ist eine Sendeanlage des Norddeutschen Rundfunks zur Ausstrahlung von Hörfunksignalen. Er steht auf der 30 Meter hohen Holter Höhe bei Altenwalde, etwa drei Kilometer südwestlich von Cuxhaven.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Sender_Cuxhaven_zur_Holter_H%C3%B6he.jpg/500px-Sender_Cuxhaven_zur_Holter_H%C3%B6he.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1167539",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-scholzplatz",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Berlin",
    "originalName": "Sender Scholzplatz",
    "englishName": "Sender Scholzplatz",
    "localizedNames": {
      "en": "Sender Scholzplatz",
      "de": "Sender Berlin-Scholzplatz"
    },
    "locality": "Berlin-Westend",
    "lat": 52.506033,
    "lng": 13.219514,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Berlin-Scholzplatz",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 230,
      "elevationMeters": 73,
      "structureType": "Stahl (Mast)",
      "owner": "Rundfunk Berlin-Brandenburg (rbb)",
      "yearBuilt": 1963,
      "yearOperational": 1963,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Berlin_-_Sender_Scholzplatz.jpg/500px-Berlin_-_Sender_Scholzplatz.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270577",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-kreuzberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Kreuzberg",
    "englishName": "transmitter Kreuzberg",
    "localizedNames": {
      "en": "transmitter Kreuzberg",
      "de": "Sender Kreuzberg"
    },
    "locality": "Kreuzberg bei Bischofsheim in der Rhön",
    "lat": 50.369439,
    "lng": 9.980508,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Kreuzberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 227,
      "elevationMeters": 928,
      "structureType": "Stahl (Mast)",
      "owner": "Bayerischer Rundfunk",
      "yearBuilt": 1985,
      "yearOperational": 1985,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Kreuzberg ist eine seit 1951 existierende Sendeanlage des Bayerischen Rundfunks auf dem Kreuzberg, einem 927,8 m ü. NHN hohen Berg nahe Bischofsheim in der Rhön im bayerischen Landkreis Rhön-Grabfeld des…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Rh%C3%B6n_-_Sender_Kreuzberg_-_2016.jpg/500px-Rh%C3%B6n_-_Sender_Kreuzberg_-_2016.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270376",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-huhnerberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Hühnerberg",
    "englishName": "Sender Hühnerberg",
    "localizedNames": {
      "en": "Sender Hühnerberg",
      "de": "Sender Hühnerberg (Schwaben)"
    },
    "locality": "Hühnerberg bei Harburg",
    "lat": 48.785542,
    "lng": 10.668209,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_H%C3%BChnerberg_(Schwaben)",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 562,
      "structureType": "Stahl (Anlage)",
      "owner": "Bayerischer Rundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Hühnerberg befindet sich seit 1952 auf dem 570 m hohen Hühnerberg bei Harburg (Schwaben). Er ist ein Grundnetzsender für Hörfunk des Bayerischen Rundfunks.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Sender-h%C3%BChnerberg.jpg/500px-Sender-h%C3%BChnerberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270320",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernsehturm-dresden",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen",
    "originalName": "Fernsehturm Dresden",
    "englishName": "Dresden TV tower",
    "localizedNames": {
      "en": "Dresden TV tower",
      "de": "Fernsehturm Dresden"
    },
    "address": "Wachwitz",
    "locality": "Dresden",
    "lat": 51.04,
    "lng": 13.838889,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernsehturm_Dresden",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Dresden 10"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 252,
      "elevationMeters": 231,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1964,
      "yearOperational": 1969,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernsehturm Dresden steht auf den Dresdner Elbhängen im Dresdner Stadtteil Wachwitz und dient seit 1969 als Sendeturm für Fernsehen und Rundfunk sowie später auch für Mobilfunk. Mit einer Gesamthöhe von 252…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Dresden_Fernsehturm.jpg/500px-Dresden_Fernsehturm.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q277572",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-teutoburger-wald",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Sender Teutoburger Wald",
    "englishName": "Sender Teutoburger Wald",
    "localizedNames": {
      "en": "Sender Teutoburger Wald",
      "de": "Sender Teutoburger Wald"
    },
    "locality": "Detmold",
    "lat": 51.906044,
    "lng": 8.821789,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Teutoburger_Wald",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "radio-mast",
      "structureHeightMeters": 298,
      "elevationMeters": 401,
      "antennaType": "April 2006",
      "structureType": "Stahl (Mast)",
      "owner": "Westdeutscher Rundfunk Köln",
      "yearBuilt": 1986,
      "yearOperational": 1986,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Teutoburger Wald ist ein Grundnetzsender des WDR auf dem 393 m ü. NHN hohen Bielstein im Teutoburger Wald südwestlich von Detmold im nordrhein-westfälischen Kreis Lippe.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Detmold_-_2014-05-31_-_Sender_Bielstein_%281%29.jpg/500px-Detmold_-_2014-05-31_-_Sender_Bielstein_%281%29.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1717891",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-kleve",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Sender Kleve",
    "englishName": "Kleve transmitter",
    "localizedNames": {
      "en": "Kleve transmitter",
      "de": "Rundfunksender Kleve"
    },
    "locality": "Kleve",
    "lat": 51.786411,
    "lng": 6.111144,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Kleve",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 126,
      "elevationMeters": 99,
      "structureType": "Stahl (Mast)",
      "operator": "Westdeutscher Rundfunk",
      "owner": "Westdeutscher Rundfunk Köln",
      "yearBuilt": 1994,
      "yearOperational": 1994,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Kleve ist eine Anlage des Westdeutschen Rundfunks zur Verbreitung von Hörfunk- und Fernsehprogrammen auf dem Bresserberg in Kleve.",
      "wikidataId": "Q2176216",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sendeturm-hornisgrinde",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sendeturm Hornisgrinde",
    "englishName": "Hornisgrinde transmitter",
    "localizedNames": {
      "en": "Hornisgrinde transmitter",
      "de": "Sender Hornisgrinde"
    },
    "locality": "Sasbachwalden",
    "lat": 48.610778,
    "lng": 8.201839,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hornisgrinde",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 206.8,
      "elevationMeters": 1125,
      "structureType": "Beton/Stahlbeton (Turm)",
      "operator": "Südwestrundfunk",
      "owner": "Südwestrundfunk",
      "yearBuilt": 1971,
      "yearOperational": 1972,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Hornisgrinde ist ein Grundnetzsender des Südwestrundfunks (ehemals Südwestfunk) für Hörfunk. Er befindet sich auf der Hornisgrinde, dem höchsten Berg des Nordschwarzwaldes, in einer Höhe von 1125 m ü.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Sender_Hornisgrinde.jpg/500px-Sender_Hornisgrinde.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270312",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-petersberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen-Anhalt",
    "originalName": "Fernmeldeturm Petersberg",
    "englishName": "Sender Petersberg",
    "localizedNames": {
      "en": "Sender Petersberg",
      "de": "Fernmeldeturm Petersberg"
    },
    "locality": "Petersberg",
    "lat": 51.595462,
    "lng": 11.957315,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Petersberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 119,
      "elevationMeters": 250,
      "structureType": "Turm",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1963,
      "yearOperational": 1965,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Petersberg wurde 1963 bis 1965 von der Deutschen Post auf dem Petersberg bei Halle neben den bestehenden Richtfunkturm (A-Turm) erbaut. Grund für seine Errichtung war der Ausbau und…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Halle_Sender_Petersberg.JPG/500px-Halle_Sender_Petersberg.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407101",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-berkenthin",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Schleswig-Holstein",
    "originalName": "Sender Berkenthin",
    "englishName": "Berkenthin transmitter",
    "localizedNames": {
      "en": "Berkenthin transmitter",
      "de": "Sender Berkenthin"
    },
    "locality": "Groß Disnack",
    "lat": 53.743158,
    "lng": 10.704436,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Berkenthin",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Berkenthin 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 149.1,
      "elevationMeters": 67,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Berkenthin (Interne Bezeichnung der Deutschen Telekom Funkübertragungsstelle Berkenthin 1) ist ein Grundnetzsender für UKW-Rundfunk und Fernsehen der Deutschen Funkturm GmbH (DFMG). Er befindet sich auf…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Sender_Berkenthin_01.jpg/500px-Sender_Berkenthin_01.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270101",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-wendelstein",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Wendelstein",
    "englishName": "Wendelstein transmitter",
    "localizedNames": {
      "en": "Wendelstein transmitter",
      "de": "Sender Wendelstein"
    },
    "locality": "Wendelstein",
    "lat": 47.70375,
    "lng": 12.012667,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Wendelstein",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "structureHeightMeters": 55,
      "elevationMeters": 1794,
      "structureType": "Stahl (Mast)",
      "owner": "Bayerischer Rundfunk",
      "yearBuilt": 1964,
      "yearOperational": 1964,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Wendelstein_Transmitter.jpg/500px-Wendelstein_Transmitter.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270662",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-waldenburg-friedrichsberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Waldenburg-Friedrichsberg",
    "englishName": "Sendeturm Waldenburg-Friedrichsberg",
    "localizedNames": {
      "en": "Sendeturm Waldenburg-Friedrichsberg",
      "de": "Sender Waldenburg-Friedrichsberg"
    },
    "locality": "Waldenburg",
    "lat": 49.184786,
    "lng": 9.665764,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Waldenburg-Friedrichsberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 150,
      "elevationMeters": 515,
      "structureType": "Beton/Stahl/Stahlbeton (Turm)",
      "owner": "Südwestrundfunk",
      "yearBuilt": 2006,
      "yearOperational": 2008,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Waldenburg-Friedrichsberg ist eine Sendeanlage des Südwestrundfunks für UKW-Hörfunk und Fernsehen auf dem Friedrichsberg östlich von Waldenburg. Als Antennenträger wird ein 150 Meter hoher Stahlbeton- und…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Sendeturm_Waldenburg-Friedrichsberg_2015.jpg/500px-Sendeturm_Waldenburg-Friedrichsberg_2015.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270781",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-aachen-stolberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Sender Aachen-Stolberg",
    "englishName": "Sender Aachen-Stolberg",
    "localizedNames": {
      "de": "Sender Aachen-Stolberg"
    },
    "locality": "Donnerberg (Stolberg)",
    "lat": 50.778808,
    "lng": 6.243647,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Aachen-Stolberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 231,
      "antennaHeightMeters": 20,
      "elevationMeters": 285,
      "structureType": "Stahl (Mast)",
      "owner": "Westdeutscher Rundfunk Köln",
      "yearBuilt": 1993,
      "yearOperational": 1993,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Aachen-Stolberg ist eine Sendeanlage des Westdeutschen Rundfunks (WDR) für Radio und Fernsehen im Stolberger Ortsteil Donnerberg in der nordrhein-westfälischen Städteregion Aachen. Er ist nach dem Sender…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Sender_Stolberg.jpg/500px-Sender_Stolberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1591224",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-telemax",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Telemax",
    "englishName": "Telemax",
    "localizedNames": {
      "en": "Telemax",
      "de": "Telemax"
    },
    "locality": "Hannover",
    "lat": 52.392994,
    "lng": 9.799656,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Telemax",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Hannover 9"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 282,
      "elevationMeters": 58,
      "structureType": "Beton/Stahl/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1989,
      "yearOperational": 1992,
      "operatingStatus": "active",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/5/5c/TelemaxHannover.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "wikidataId": "Q451592",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-koblenz-dieblich-na-heck",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Koblenz (Dieblich-Naßheck)",
    "englishName": "Sender Koblenz (Dieblich-Naßheck)",
    "localizedNames": {
      "de": "Sender Koblenz"
    },
    "locality": "Dieblich",
    "lat": 50.26005,
    "lng": 7.520897,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Koblenz_(Dieblich-Na%C3%9Fheck)",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "radio-mast",
      "structureHeightMeters": 280,
      "elevationMeters": 421,
      "structureType": "Stahl (Mast)",
      "owner": "Südwestrundfunk",
      "yearBuilt": 1964,
      "yearOperational": 1964,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Koblenz (Dieblich-Naßheck) ist eine Sendeeinrichtung des Südwestrundfunks für UKW-Hörfunk auf dem Gebiet der Gemeinde Dieblich. Die Anlage befindet sich rund 12 km südwestlich von Koblenz beim Weiler…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Sender_Koblenz_%28Dieblich-Na%C3%9Fheck%29.jpg/500px-Sender_Koblenz_%28Dieblich-Na%C3%9Fheck%29.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1668183",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-buchen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Buchen",
    "englishName": "Sender Buchen",
    "localizedNames": {
      "en": "Sender Buchen",
      "de": "Sender Buchen"
    },
    "locality": "Buchen",
    "lat": 49.530942,
    "lng": 9.332961,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Buchen",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 53.9,
      "elevationMeters": 395,
      "structureType": "Stahl (Mast)",
      "owner": "Südwestrundfunk",
      "yearBuilt": 1951,
      "yearOperational": 1951,
      "yearDecommissioned": 2019,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Buchen ist eine Sendeanlage des Südwestrundfunks (ehemals des Süddeutschen Rundfunks), die sich an der Walldürner Straße am nördlichen Stadtrand von Buchen (Odenwald) befindet. Der ursprüngliche…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Sender_Buchen.jpg/500px-Sender_Buchen.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270149",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldegebaude-konstanz",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Fernmeldegebäude Konstanz",
    "englishName": "Fernmeldegebäude Konstanz",
    "localizedNames": {
      "de": "Fernmeldegebäude Konstanz"
    },
    "address": "Moltkestraße 4–8, 78467 Konstanz",
    "locality": "Constance",
    "lat": 47.671389,
    "lng": 9.181111,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldegeb%C3%A4ude_Konstanz",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "operatingStatus": "active",
      "facilityDescription": "Das Fernmeldegebäude Konstanz ist nach dem 78 Meter hohen Konstanzer Münster das zweithöchste Bauwerk der Stadt Konstanz. Das 16-stöckige Gebäude im Konstanzer Stadtteil Petershausen befindet sich an der Moltkestraße…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Fernmeldegeb%C3%A4ude_Konstanz_%26_Panorama.jpg/500px-Fernmeldegeb%C3%A4ude_Konstanz_%26_Panorama.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q15110653",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-freiburg-lehen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Freiburg-Lehen",
    "englishName": "Sender Freiburg-Lehen",
    "localizedNames": {
      "en": "Sender Freiburg-Lehen",
      "de": "Sender Freiburg-Lehen"
    },
    "locality": "Lehen (Freiburg im Breisgau)",
    "lat": 48.013392,
    "lng": 7.793678,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Freiburg-Lehen",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "structureHeightMeters": 92,
      "elevationMeters": 227,
      "structureType": "Stahl (Mast)",
      "owner": "Südwestrundfunk",
      "yearBuilt": 1945,
      "yearOperational": 1945,
      "operatingStatus": "inactive",
      "facilityDescription": "Der Sender Freiburg-Lehen ist eine Sendeanlage des Südwestrundfunks im Bereich Ultrakurzwelle (UKW) und war eine Anlage für die Mittelwelle (MW). Der 92 Meter hohe Sendemast befindet sich im Freiburger Ortsteil Lehen.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Sender_%28Freiburg_Lehen%29_2300.jpg/500px-Sender_%28Freiburg_Lehen%29_2300.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1494077",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-bamberg-geisberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Bamberg (Geisberg)",
    "englishName": "Bamberg transmitter",
    "localizedNames": {
      "en": "Bamberg transmitter",
      "de": "Sender Bamberg"
    },
    "locality": "Geisberg bei Strullendorf",
    "lat": 49.888939,
    "lng": 11.062411,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Bamberg_(Geisberg)",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "formerNames": [
        "Senderanlage Bamberg"
      ],
      "facilityType": "fm-broadcast-transmitter",
      "structureHeightMeters": 107,
      "elevationMeters": 585,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Bayerischer Rundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Bamberg ist eine Sendeanlage des Bayerischen Rundfunks auf dem Geisberg nordöstlich von Geisfeld, einem Ortsteil von Strullendorf im oberfränkischen Landkreis Bamberg. Ausgestrahlt werden UKW- und DAB-Signale.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Senderanlage_Bamberg.jpg/500px-Senderanlage_Bamberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1608901",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-gera-ronneburg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Thüringen",
    "originalName": "Sender Gera-Ronneburg",
    "englishName": "Sender Gera-Ronneburg",
    "localizedNames": {
      "en": "Sender Gera-Ronneburg",
      "de": "Sender Gera-Ronneburg"
    },
    "locality": "Rückersdorf",
    "lat": 50.811242,
    "lng": 12.215697,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Gera-Ronneburg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 163,
      "elevationMeters": 366,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1994,
      "yearOperational": 1994,
      "operatingStatus": "inactive",
      "facilityDescription": "Der Sender Gera-Ronneburg ist eine Rundfunk- und Fernmeldeanlage in der Nähe von Rückersdorf (Thüringen) die seit 1994 von der Deutsche Funkturm, eine Tochtergesellschaft der Deutschen Telekom, betrieben wird. Der…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Sender_Ronneburg.png/500px-Sender_Ronneburg.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1783740",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-rheinsender",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Rheinsender",
    "englishName": "Rheinsender",
    "localizedNames": {
      "en": "Rheinsender",
      "de": "Rheinsender"
    },
    "locality": "Wolfsheim",
    "lat": 49.878389,
    "lng": 8.051028,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Rheinsender",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 258,
      "structureType": "Anlage",
      "owner": "Südwestrundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Rheinsender ist eine Sendeanlage des Südwestrundfunks für UKW-Hörfunk in der Nähe von Wolfsheim im Landkreis Mainz-Bingen. Bis zum 8.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Rheinsender_Fachwerkmast_2025_ks01.jpg/500px-Rheinsender_Fachwerkmast_2025_ks01.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2147959",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-lorrach-obertullingen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Lörrach (Obertüllingen)",
    "englishName": "Sender Lörrach (Obertüllingen)",
    "localizedNames": {
      "de": "Sender Lörrach"
    },
    "locality": "Tüllingen (Lörrach)",
    "lat": 47.601082,
    "lng": 7.639949,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_L%C3%B6rrach_(Obert%C3%BCllingen)",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 404,
      "structureType": "Beton/Stahlbeton (Mast)",
      "owner": "DFMG",
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Sender_L%C3%B6rrach.JPG/500px-Sender_L%C3%B6rrach.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1791444",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-langenberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Sender Langenberg",
    "englishName": "Langenberg transmission tower",
    "localizedNames": {
      "en": "Langenberg transmission tower",
      "ja": "ランゲンベルク通信塔",
      "de": "Sender Langenberg"
    },
    "locality": "Langenberg",
    "lat": 51.3563,
    "lng": 7.1341,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Langenberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 301,
      "elevationMeters": 242,
      "structureType": "Anlage",
      "owner": "Westdeutscher Rundfunk",
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Langenberg_Communication_Towers.jpg/500px-Langenberg_Communication_Towers.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q882793",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-brandenkopf",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Brandenkopf",
    "englishName": "Brandenkopf transmitter",
    "localizedNames": {
      "en": "Brandenkopf transmitter",
      "de": "Sender Brandenkopf"
    },
    "locality": "Brandenkopf bei Oberharmersbach",
    "lat": 48.338339,
    "lng": 8.153547,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Brandenkopf",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Hausach 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 113.7,
      "elevationMeters": 950,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1976,
      "yearOperational": 1976,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Brandenkopf ist ein 114 m hoher Sendeturm der Deutschen Funkturm aus Stahlbeton, der sich seit 1976 auf dem Brandenkopf befindet. Er ersetzt einen in den 1950er Jahren als freistehende…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Sender_Brandenkopf.png/500px-Sender_Brandenkopf.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270139",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-buttelberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Büttelberg",
    "englishName": "Sender Büttelberg",
    "localizedNames": {
      "en": "Sender Büttelberg",
      "de": "Sender Büttelberg"
    },
    "locality": "Büttelberg bei Marktbergel",
    "lat": 49.4146,
    "lng": 10.378,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_B%C3%BCttelberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 527,
      "antennaType": "1969",
      "structureType": "Anlage",
      "owner": "Bayerischer Rundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Büttelberg (alternativ Büttelberg/Frankenhöhe) auf dem Büttelberg ist seit 1952 Standort einer Sendeanlage (Standorthöhe 527 m ü. NN) für Radio- und Fernsehprogramme.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Sender_B%C3%BCttelberg.jpg/500px-Sender_B%C3%BCttelberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270162",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-rundfunk-sendeanlagen-auf-rugen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Mecklenburg-Vorpommern",
    "originalName": "Rundfunk-Sendeanlagen auf Rügen",
    "englishName": "Rundfunk-Sendeanlagen auf Rügen",
    "localizedNames": {
      "de": "Rundfunk-Sendeanlagen auf Rügen"
    },
    "locality": "Mecklenburg-Vorpommern",
    "lat": 54.323611,
    "lng": 13.341389,
    "coordinateAccuracy": "approximate",
    "coordinateSource": "de.wikipedia UKW List DMS",
    "verificationStatus": "partially-verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Rundfunk-Sendeanlagen_auf_R%C3%BCgen",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "operatingStatus": "active",
      "facilityDescription": "Für die Hör- und Fernsehrundfunk-Versorgung werden bzw. wurden auf der Insel Rügen drei Sendestandorte genutzt.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Sender_Garz.jpg/500px-Sender_Garz.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2176052",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernsehturm-dequede",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen-Anhalt",
    "originalName": "Fernsehturm Dequede",
    "englishName": "Fernsehturm Dequede",
    "localizedNames": {
      "en": "Fernsehturm Dequede",
      "de": "Fernsehturm Dequede"
    },
    "locality": "Krevese (Osterburg (Altmark))",
    "lat": 52.829167,
    "lng": 11.689167,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernsehturm_Dequede",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 184.5,
      "antennaHeightMeters": 119.1,
      "elevationMeters": 58,
      "antennaType": "20. Mai 2008",
      "structureType": "Beton/Stahl/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1956,
      "yearOperational": 1959,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernsehturm Dequede befindet sich südöstlich des Osterburger Ortsteiles Dequede im Landkreis Stendal in Sachsen-Anhalt (Deutschland). Er wurde zwischen 1956 und 1959 als erster Fernsehturm der DDR nach dem…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Funkturm_dequede.jpg/500px-Funkturm_dequede.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407279",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-remda",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Thüringen",
    "originalName": "Sender Remda",
    "englishName": "Remda transmitting mast",
    "localizedNames": {
      "en": "Remda transmitting mast",
      "de": "Sender Remda"
    },
    "locality": "auf dem Großen Kalmberg bei Stadtilm auf der Ilm-Saale-Platte",
    "lat": 50.77369,
    "lng": 11.18284,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Remda",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Remda 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 169.5,
      "structureType": "Stahlgitter (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1993,
      "yearOperational": 1994,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Sender_Remda.JPG/500px-Sender_Remda.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q23786502",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-muhlacker",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Mühlacker",
    "englishName": "Mühlacker radio transmitter",
    "localizedNames": {
      "en": "Mühlacker radio transmitter",
      "ja": "ミュールアッカー・ラジオ送信施設",
      "de": "Sender Mühlacker"
    },
    "locality": "Mühlacker",
    "lat": 48.941,
    "lng": 8.852,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_M%C3%BChlacker",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 304,
      "structureType": "Anlage",
      "owner": "Südwestrundfunk",
      "yearBuilt": 1949,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Sender_M%C3%BChlacker.JPG/500px-Sender_M%C3%BChlacker.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q883860",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-landshut",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Landshut",
    "englishName": "Sender Landshut",
    "localizedNames": {
      "de": "Sender Landshut"
    },
    "locality": "Landshut",
    "lat": 48.524311,
    "lng": 12.171619,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Landshut",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "structureHeightMeters": 77,
      "elevationMeters": 485,
      "structureType": "Stahl (Turm)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Auf der Weickmannshöhe betreibt die Deutsche Telekom einen Sendeturm zur Abstrahlung von TV, Hörfunk, Mobilfunk und Richtfunk. Die Hörfunkprogramme des BR werden auf der Gemarkung Altdorf an der A92 mit den Koordinaten.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Sender_Landshut.jpg/500px-Sender_Landshut.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1688677",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-schafberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen",
    "originalName": "Schafberg",
    "englishName": "Schafberg",
    "localizedNames": {
      "en": "Schafberg",
      "de": "Schafberg"
    },
    "locality": "Löbau",
    "lat": 51.093583,
    "lng": 14.699972,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Schafberg_(L%C3%B6bau)",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 451,
      "operatingStatus": "active",
      "facilityDescription": "Der Schafberg ist ein 450,5 m ü. NHN hoher Berg östlich der Stadt Löbau (Land Sachsen, Landkreis Görlitz).",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/L%C3%B6bau_-_Landesgartenschau_026_ies.jpg/500px-L%C3%B6bau_-_Landesgartenschau_026_ies.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1370214",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-eifel-barbelkreuz",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Sender Eifel-Bärbelkreuz",
    "englishName": "Sender Eifel-Bärbelkreuz",
    "localizedNames": {
      "de": "Sender Eifel-Bärbelkreuz"
    },
    "locality": "Hellenthal",
    "lat": 50.422578,
    "lng": 6.459003,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Eifel-B%C3%A4rbelkreuz",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 167,
      "antennaHeightMeters": 45,
      "elevationMeters": 652,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Westdeutscher Rundfunk Köln",
      "yearBuilt": 1985,
      "yearOperational": 1985,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Eifel-Bärbelkreuz ist eine Sendeanlage des Westdeutschen Rundfunks (WDR) im Zitterwald, Kreis Euskirchen, Nordrhein-Westfalen (Deutschland). Sein 1985 erbauter Sendeturm ist 167 m hoch.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Sendeturm_NRW_Eifel-Baerbelkreuz.jpg/500px-Sendeturm_NRW_Eifel-Baerbelkreuz.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270210",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-hanns-martin-schleyer-halle",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Hanns-Martin-Schleyer-Halle",
    "englishName": "Hanns-Martin-Schleyer-Halle",
    "localizedNames": {
      "en": "Hanns-Martin-Schleyer-Halle",
      "ja": "ハンス・マルティン・シュライヤー・ハレ",
      "de": "Hanns-Martin-Schleyer-Halle"
    },
    "address": "Mercedesstraße 69, 70372 Stuttgart",
    "locality": "Mercedesstraße 69, Stuttgart-Bad Cannstatt, Baden-Württemberg, Deutschland",
    "lat": 48.79403,
    "lng": 9.226879,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Hanns-Martin-Schleyer-Halle",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "operator": "in.Stuttgart Veranstaltungsgesellschaft mbH",
      "owner": "Objektgesellschaft Veranstaltungen und Märkte Stuttgart mbH & Co. KG",
      "yearBuilt": 1983,
      "operatingStatus": "active",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/8/8c/Schleyerhalle-West.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "officialWebsite": "http://www.schleyerhalle.de",
      "wikidataId": "Q648057",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-kulpenberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Thüringen",
    "originalName": "Sender Kulpenberg",
    "englishName": "Kulpenburg TV tower",
    "localizedNames": {
      "en": "Kulpenburg TV tower",
      "de": "Sender Kulpenberg"
    },
    "locality": "Kulpenberg bei Steinthaleben",
    "lat": 51.411847,
    "lng": 11.07615,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Kulpenberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 123,
      "elevationMeters": 473,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1959,
      "yearOperational": 1964,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Kulpenberg ist ein von 1959 bis 1964 auf dem im Kyffhäusergebirge in der Gemarkung Steinthaleben gelegenen Kulpenberg (473,4 m ü. NN) errichteter 94 Meter hoher Fernmeldeturm.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Kulpenberg_Fernsehturm.JPG/500px-Kulpenberg_Fernsehturm.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270402",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-ble-berg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Thüringen",
    "originalName": "Sender Bleßberg",
    "englishName": "Sender Bleßberg",
    "localizedNames": {
      "de": "Sender Bleßberg"
    },
    "locality": "auf dem Bleßberg bei Siegmundsburg im Thüringer Schiefergebirge",
    "lat": 50.446822,
    "lng": 11.004367,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Ble%C3%9Fberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Eisfeld 3"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 195.1,
      "antennaHeightMeters": 35,
      "elevationMeters": 866,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1970,
      "yearOperational": 1976,
      "operatingStatus": "inactive",
      "facilityDescription": "Der Sender Bleßberg im Thüringer Schiefergebirge ist eine Sendeanlage auf dem 866,9 m ü. NHN hohen Bleßberg bei Siegmundsburg im thüringischen Landkreis Sonneberg.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Sender_ble%C3%9Fberg_08_2015.jpg/500px-Sender_ble%C3%9Fberg_08_2015.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270121",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-kaiserslautern",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Fernmeldeturm Kaiserslautern",
    "englishName": "Fernmeldeturm Kaiserslautern",
    "localizedNames": {
      "en": "Fernmeldeturm Kaiserslautern",
      "de": "Fernmeldeturm Kaiserslautern"
    },
    "locality": "Kaiserslautern",
    "lat": 49.412583,
    "lng": 7.740639,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Kaiserslautern",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 133,
      "elevationMeters": 421,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1985,
      "yearOperational": 1988,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Kaiserslautern ist eine Sendeeinrichtung für UKW, DAB+ und DVB-T im Stadtteil Dansenberg in Kaiserslautern. Der von 1985 bis 1987 erbaute und 133 Meter hohe Fernmeldeturm ist ein sogenannter…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Fernmeldeturm_Dansenberg.jpg/500px-Fernmeldeturm_Dansenberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407075",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-blauen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Blauen",
    "englishName": "Sender Blauen",
    "localizedNames": {
      "en": "Sender Blauen",
      "de": "Sender Blauen"
    },
    "locality": "Berg Blauen bei Malsburg-Marzell",
    "lat": 47.777806,
    "lng": 7.701553,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Blauen",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Badenweiler 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 96.5,
      "elevationMeters": 1161,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1985,
      "yearOperational": 1985,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Blauen (auch: Fernmeldeturm Blauen) auf dem Blauen (auch Hochblauen) ist ein 1985 errichteter, zunächst 96,5 Meter hoher Fernmelde- bzw. Funkturm der Deutschen Funkturm GmbH für Hörfunk und Richtfunk in…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Fernmeldeturm_Blauen25082022_4.png/500px-Fernmeldeturm_Blauen25082022_4.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270116",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-dalum-bippen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Dalum (Bippen)",
    "englishName": "Dalum (Bippen)",
    "localizedNames": {
      "de": "Dalum"
    },
    "locality": "Osnabrück District",
    "lat": 52.5528,
    "lng": 7.7313,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Dalum_(Bippen)",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "operatingStatus": "active",
      "facilityDescription": "Dalum ist ein Ortsteil und eine Gemarkung der Gemeinde Bippen im Landkreis Osnabrück in Niedersachsen. Der Ort bildete bis 1972 eine Gemeinde im damaligen Landkreis Bersenbrück.",
      "wikidataId": "Q139731248",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-allmutsberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hessen",
    "originalName": "Fernmeldeturm Allmutsberg",
    "englishName": "Fernmeldeturm Allmutsberg",
    "localizedNames": {
      "en": "Fernmeldeturm Allmutsberg",
      "de": "Fernmeldeturm Allmutsberg"
    },
    "locality": "Homberg (Efze)",
    "lat": 51.00102,
    "lng": 9.45069,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Allmutsberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 76,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Allmutsberg ist ein Fernmeldeturm (FMT) auf dem Allmutsberg in Homberg (Efze) im nordhessischen Schwalm-Eder-Kreis. Er ist ein Typenturm der Bauart FMT 9/84 und 76 m hoch.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Sendeturm_Allmutsberg.jpg/500px-Sendeturm_Allmutsberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q124330880",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-langenburg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Langenburg",
    "englishName": "Sender Langenburg",
    "localizedNames": {
      "en": "Sender Langenburg",
      "de": "Sender Langenburg"
    },
    "locality": "Langenburg",
    "lat": 49.263936,
    "lng": 9.873383,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Langenburg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "FuÜSt Langenburg 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 150,
      "elevationMeters": 490,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1966,
      "yearOperational": 1966,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Langenburg ist ein Grundnetzsender der Deutschen Funkturm zur Ausstrahlung von Hörfunksignalen. Er befindet sich etwa zwei Kilometer nordöstlich der baden-württembergischen Stadt Langenburg.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Sendemast_Langenburg.JPG/500px-Sendemast_Langenburg.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1546374",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-eggberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Eggberg",
    "englishName": "Sender Eggberg",
    "localizedNames": {
      "de": "Sender Eggberg"
    },
    "locality": "Bad Säckingen",
    "lat": 47.576414,
    "lng": 7.948056,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Eggberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 709,
      "structureType": "Stahlbeton (Mast)",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Eggberg ist eine Sendeanlage des Südwestrundfunks (ehemals des Südwestfunks) zur Ausstrahlung von Hörfunk- und Fernsehsignalen. Er befindet sich auf dem 709 Meter hohen Eggberg nördlich von Bad Säckingen.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Sendeturm_Eggberg.jpg/500px-Sendeturm_Eggberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270206",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-ober-olm",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Fernmeldeturm Ober-Olm",
    "englishName": "Fernmeldeturm Ober-Olm",
    "localizedNames": {
      "de": "Fernmeldeturm Ober-Olm"
    },
    "locality": "Ober-Olm",
    "lat": 49.942189,
    "lng": 8.171361,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Ober-Olm",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Mainz 3"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 108.3,
      "elevationMeters": 255,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1966,
      "yearOperational": 1966,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Mainz_-_Fernsehturm_-_2018-05-06_15-54-00.jpg/500px-Mainz_-_Fernsehturm_-_2018-05-06_15-54-00.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407098",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-vogtsburg-totenkopf",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Fernmeldeturm Vogtsburg-Totenkopf",
    "englishName": "Fernmeldeturm Vogtsburg-Totenkopf",
    "localizedNames": {
      "en": "Fernmeldeturm Vogtsburg-Totenkopf",
      "de": "Fernmeldeturm Vogtsburg-Totenkopf"
    },
    "locality": "Berg Totenkopf bei Vogtsburg im Kaiserstuhl",
    "lat": 48.080817,
    "lng": 7.669164,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Vogtsburg-Totenkopf",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Vogtsburg 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 151.3,
      "elevationMeters": 542,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1985,
      "yearOperational": 1987,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Fernmeldeturm_Totenkopf17062021_3.png/500px-Fernmeldeturm_Totenkopf17062021_3.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407115",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-kettrichhof",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Kettrichhof",
    "englishName": "Kettrichhof transmitter",
    "localizedNames": {
      "en": "Kettrichhof transmitter",
      "de": "Sender Kettrichhof"
    },
    "locality": "Kettrichhof (Lemberg)",
    "lat": 49.145425,
    "lng": 7.586933,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Kettrichhof",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 236,
      "elevationMeters": 436,
      "antennaType": "19. November 2007",
      "structureType": "Stahl (Mast)",
      "owner": "Südwestrundfunk",
      "yearBuilt": 1989,
      "yearOperational": 1989,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Kettrichhof ist eine Sendeeinrichtung des Südwestrundfunks für UKW, DAB und DVB-T in der Nähe des zu Lemberg gehörenden Kettrichhofs. Der im Landkreis Südwestpfalz südlich von Pirmasens gelegene Sender…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Sender_Kettrichhof.JPG/500px-Sender_Kettrichhof.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270352",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-heidelstein",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hessen",
    "originalName": "Sender Heidelstein",
    "englishName": "Heidelstein transmitter",
    "localizedNames": {
      "en": "Heidelstein transmitter",
      "de": "Sender Heidelstein"
    },
    "locality": "Oberelsbach",
    "lat": 50.4605,
    "lng": 10.006836,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Heidelstein",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Bischofsheim 2"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 218.6,
      "elevationMeters": 926,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1969,
      "yearOperational": 1969,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Heidelstein befindet sich auf dem 926 m hohen Heidelstein im fränkischen Teil der Rhön. Er besteht aus einem 1969 erbauten 218 Meter hohen abgespannten Stahlrohrmast der Deutschen Telekom AG, der Antennen…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Heidelsteinsender.jpg/500px-Heidelsteinsender.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270270",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-grunwettersbach",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Fernmeldeturm Grünwettersbach",
    "englishName": "Fernmeldeturm Karlsruhe-Grünwettersbach",
    "localizedNames": {
      "en": "Fernmeldeturm Karlsruhe-Grünwettersbach",
      "de": "Fernmeldeturm Grünwettersbach"
    },
    "locality": "Grünwettersbach",
    "lat": 48.956807,
    "lng": 8.451817,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Gr%C3%BCnwettersbach",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Karlsruhe 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 144.7,
      "elevationMeters": 327,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1968,
      "yearOperational": 1968,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Grünwettersbach ist ein 144,7 Meter hoher, für die Öffentlichkeit nicht zugänglicher Fernmeldeturm. Er wurde 1968 erbaut und befindet sich westlich des Karlsruher Stadtteils Grünwettersbach.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Fernmeldeturm-Gruenwettersbach.jpg/500px-Fernmeldeturm-Gruenwettersbach.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407049",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-barsinghausen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Fernmeldeturm Barsinghausen",
    "englishName": "Fernmeldeturm Barsinghausen",
    "localizedNames": {
      "en": "Fernmeldeturm Barsinghausen",
      "de": "Fernmeldeturm Barsinghausen"
    },
    "locality": "Berg Großer Hals bei Lauenau",
    "lat": 52.283464,
    "lng": 9.420567,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Barsinghausen",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Barsinghausen 2"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 150,
      "elevationMeters": 361,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1969,
      "yearOperational": 1969,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Barsinghausen (intern: Funkübertragungsstelle Barsinghausen 2) ist ein 150 Meter hoher Fernmeldeturm der Deutschen Funkturm. Er befindet sich auf dem 361 Meter hohen Großen Hals innerhalb des…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Fernmeldeturm_Barsinghausen_IMG_3223.JPG/500px-Fernmeldeturm_Barsinghausen_IMG_3223.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1290334",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-bungsberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Schleswig-Holstein",
    "originalName": "Fernmeldeturm Bungsberg",
    "englishName": "Bungsberg telecommunications tower",
    "localizedNames": {
      "en": "Bungsberg telecommunications tower",
      "de": "Fernmeldeturm Bungsberg"
    },
    "locality": "Schönwalde am Bungsberg",
    "lat": 54.209451,
    "lng": 10.724126,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Bungsberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Schönwalde 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 179,
      "elevationMeters": 161,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1975,
      "yearOperational": 1977,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Bungsberg ist ein 179 m hoher Fernmeldeturm auf dem Bungsberg in Schleswig-Holstein, der von der damaligen Deutschen Bundespost zwischen 1975 und 1977 errichtet wurde. Der Typenturm in…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Bungsberg_Fernmeldeturm_2012a.jpg/500px-Bungsberg_Fernmeldeturm_2012a.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407033",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-breitenberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Breitenberg",
    "englishName": "Breitenberg",
    "localizedNames": {
      "en": "Breitenberg",
      "de": "Breitenberg"
    },
    "locality": "Pfronten",
    "lat": 47.548889,
    "lng": 10.5475,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Breitenberg_(Tannheimer_Berge)",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 1838,
      "operatingStatus": "active",
      "facilityDescription": "Der Breitenberg ist ein 1838 m ü. NHN hoher Berg in den Tannheimer Bergen der Allgäuer Alpen.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/AggensteinBreitenberg1.jpg/500px-AggensteinBreitenberg1.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q881991",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-torfhaus",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Sender Torfhaus",
    "englishName": "Torfhaus transmitter",
    "localizedNames": {
      "en": "Torfhaus transmitter",
      "de": "Sender Torfhaus"
    },
    "locality": "Lerchenköpfe (Nordkuppe), bei Torfhaus im Harz",
    "lat": 51.808787,
    "lng": 10.534895,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Torfhaus",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 801,
      "structureType": "Anlage",
      "owner": "Deutsche Funkturm (DFMG)",
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Torfhaus_im_Harz_IMG_4554.jpg/500px-Torfhaus_im_Harz_IMG_4554.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270618",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-wesel",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Sender Wesel",
    "englishName": "Wesel transmitter",
    "localizedNames": {
      "en": "Wesel transmitter",
      "de": "Sender Wesel"
    },
    "locality": "Wesel",
    "lat": 51.648894,
    "lng": 6.577897,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Wesel",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 320.8,
      "elevationMeters": 19,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1968,
      "yearOperational": 1968,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/SenderWesel.jpg/500px-SenderWesel.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270684",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-kaltenkirchen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Schleswig-Holstein",
    "originalName": "Sender Kaltenkirchen",
    "englishName": "Kaltenkirchen transmitter",
    "localizedNames": {
      "en": "Kaltenkirchen transmitter",
      "de": "Sender Kaltenkirchen"
    },
    "locality": "Kisdorf",
    "lat": 53.813186,
    "lng": 10.042161,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Kaltenkirchen",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "radio-mast",
      "structureHeightMeters": 92,
      "elevationMeters": 82,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Kaltenkirchen ist eine Sendeanlage (kurz Sender) für Hörfunk im Gemeindegebiet von Kisdorf östlich von der namensgebenden Stadt im Kreis Segeberg. Als Antennenträger wird ein Sendemast in der Bauart eines…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Sender_Kaltenkirchen.jpg/500px-Sender_Kaltenkirchen.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270336",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-meeder",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Meeder",
    "englishName": "Sender Meeder",
    "localizedNames": {
      "en": "Sender Meeder",
      "de": "Sender Meeder"
    },
    "locality": "Meeder",
    "lat": 50.355489,
    "lng": 10.915533,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Meeder",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "radio-mast",
      "structureHeightMeters": 101,
      "elevationMeters": 510,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1965,
      "yearOperational": 1965,
      "operatingStatus": "active",
      "facilityDescription": "Auf der Sennigshöhe, nahe der Ortschaft Mirsdorf, einem Ortsteil der Gemeinde Meeder, betreibt die Deutsche Telekom seit 1965 eine Sendeanlage für UKW-Hörfunk, Mobilfunk und Richtfunk. Als Antennenträger wird ein 101…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Sender_Meeder.jpg/500px-Sender_Meeder.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270439",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-iberger-kugel",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Iberger Kugel",
    "englishName": "Sender Iberger Kugel",
    "localizedNames": {
      "en": "Sender Iberger Kugel",
      "de": "Sender Iberger Kugel"
    },
    "locality": "Isny im Allgäu",
    "lat": 47.639414,
    "lng": 10.077297,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Iberger_Kugel",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "radio-mast",
      "elevationMeters": 1037,
      "structureType": "Beton/Stahl (Mast)",
      "yearBuilt": 2003,
      "yearOperational": 2003,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Iberger Kugel ist ein Sender für Hörfunk in Baden-Württemberg. Er steht ca.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Sendeturm_Iberger_Kugel_2.JPG/500px-Sendeturm_Iberger_Kugel_2.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270321",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-koblenz",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Fernmeldeturm Koblenz",
    "englishName": "Fernmeldeturm Koblenz",
    "localizedNames": {
      "en": "Fernmeldeturm Koblenz",
      "de": "Fernmeldeturm Koblenz"
    },
    "locality": "Kühkopf bei Koblenz",
    "lat": 50.309039,
    "lng": 7.569642,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Koblenz",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Koblenz 10"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 265.5,
      "elevationMeters": 384,
      "antennaType": "Juli 2008",
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1974,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Koblenz (auch Fernmeldeturm Kühkopf oder Koblenz 10) steht im Stadtwald von Koblenz auf dem Gipfel des Kühkopfs. Der 265,5 Meter hohe Fernmeldeturm ist nach dem SWR-Sender Koblenz das zweithöchste…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Fernmeldeturm_Koblenz_2011.jpg/500px-Fernmeldeturm_Koblenz_2011.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q883629",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-schonbuhl",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Schönbühl",
    "englishName": "Schönbühl",
    "localizedNames": {
      "en": "Schönbühl",
      "de": "Schönbühl"
    },
    "locality": "Baden-Württemberg",
    "lat": 48.801301,
    "lng": 9.419793,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sch%C3%B6nb%C3%BChl_(Weinstadt)",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 446,
      "operatingStatus": "active",
      "facilityDescription": "Der Schönbühl (im Volksmund: Schebbes) ist mit 446 m ü. NHN ein Berg am Rande Schurwalds in Baden-Württemberg.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/2016-11-01_Weinstadt-Karlstein_gegen_den_Sch%C3%B6nb%C3%BChl.jpg/500px-2016-11-01_Weinstadt-Karlstein_gegen_den_Sch%C3%B6nb%C3%BChl.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q31324892",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sendeturm-krehberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hessen",
    "originalName": "Sendeturm Krehberg",
    "englishName": "Sendeturm Krehberg",
    "localizedNames": {
      "en": "Sendeturm Krehberg",
      "de": "Sendeturm Krehberg"
    },
    "locality": "Krehberg bei Lindenfels",
    "lat": 49.68405,
    "lng": 8.730725,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sendeturm_Krehberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 102,
      "elevationMeters": 576,
      "structureType": "Stahl (Turm)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/de/a/a7/Krehberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "wikidataId": "Q2270374",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-kiel",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Schleswig-Holstein",
    "originalName": "Fernmeldeturm Kiel",
    "englishName": "Kiel Transmission Tower",
    "localizedNames": {
      "en": "Kiel Transmission Tower",
      "zhCN": "基尔电视塔",
      "zhTW": "基爾電視塔",
      "de": "Fernmeldeturm Kiel"
    },
    "locality": "Kiel-Gaarden-Süd und Kronsburg",
    "lat": 54.300588,
    "lng": 10.118282,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Kiel",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 226.9,
      "antennaHeightMeters": 108.2,
      "elevationMeters": 43,
      "antennaType": "Oktober 2004",
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1973,
      "yearOperational": 1974,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Kiel (auch Fernsehturm Kiel) ist mit 226,9 Metern das zweithöchste Bauwerk in Schleswig-Holstein. Das digitale Fernsehen DVB-T sowie einige UKW-Rundfunkprogramme werden von diesem Fernmeldeturm aus…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/2018-06-08_-_Fernmeldeturm_Kiel_02.jpg/500px-2018-06-08_-_Fernmeldeturm_Kiel_02.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q895816",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sendeanlagen-auf-dem-gro-en-feldberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hessen",
    "originalName": "Sendeanlagen auf dem, Großen Feldberg",
    "englishName": "Sendeanlagen auf dem Großen Feldberg",
    "localizedNames": {
      "de": "Sendeanlagen auf dem Großen Feldberg"
    },
    "locality": "Großer Feldberg",
    "lat": 50.2322,
    "lng": 8.4588,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sendeanlagen_auf_dem_Gro%C3%9Fen_Feldberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Königstein 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 879,
      "structureType": "Anlage",
      "owner": "Hessischer Rundfunk, Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Auf dem Großen Feldberg im Taunus (Hochtaunus) – nahe Ober- bzw. Niederreifenberg im Gemeindegebiet von Schmitten im hessischen Hochtaunuskreis – befinden sich mehrere Sendeanlagen für Fernsehen und Radio sowie…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/2016_Gebaeude_Grosser_Feldberg_ks01.jpg/500px-2016_Gebaeude_Grosser_Feldberg_ks01.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2269984",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-bad-mergentheim-drillberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Bad Mergentheim (Drillberg)",
    "englishName": "Drillbergturm",
    "localizedNames": {
      "en": "Drillbergturm",
      "de": "Sender Bad Mergentheim"
    },
    "locality": "Bad Mergentheim",
    "lat": 49.488317,
    "lng": 9.754661,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Bad_Mergentheim_(Drillberg)",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 328,
      "structureType": "Beton/Stahlbeton (Turm)",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Bad Mergentheim (Drillberg) ist ein Füllsender für Hörfunk. Er befindet sich oberhalb von Bad Mergentheim auf dem Drillberg, etwa ein Kilometer westlich der Innenstadt.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Sender_Bad_Mergentheim_%28Drillberg%29.jpg/500px-Sender_Bad_Mergentheim_%28Drillberg%29.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1450249",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-hamburg-rahlstedt",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hamburg",
    "originalName": "Sender Hamburg-Rahlstedt",
    "englishName": "Sender Hamburg-Rahlstedt",
    "localizedNames": {
      "en": "Sender Hamburg-Rahlstedt",
      "de": "Rundfunksender Hamburg-Rahlstedt"
    },
    "locality": "Hamburg-Rahlstedt",
    "lat": 53.625757,
    "lng": 10.196078,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hamburg-Rahlstedt",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Hamburg 140"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 250,
      "elevationMeters": 49,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1994,
      "operatingStatus": "active",
      "facilityDescription": "Der Rundfunksender Hamburg-Rahlstedt ist eine Sendeeinrichtung für UKW und DVB-T.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/H%C3%B6ltigbaum_Sendemast.jpg/500px-H%C3%B6ltigbaum_Sendemast.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1500917",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-hohe-wurzel",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Fernmeldeturm Hohe Wurzel",
    "englishName": "Fernmeldeturm Hohe Wurzel",
    "localizedNames": {
      "en": "Fernmeldeturm Hohe Wurzel",
      "de": "Fernmeldeturm Hohe Wurzel"
    },
    "locality": "Berg Hohe Wurzel, Taunusstein-Bleidenstadt",
    "lat": 50.109122,
    "lng": 8.133403,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Hohe_Wurzel",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_Deutschland"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 133,
      "elevationMeters": 615,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Hohe Wurzel befindet sich auf dem gleichnamigen Berg im Taunus. Es ist ein 133 Meter hoher Fernmeldeturm in Stahlbetonbauweise, welcher das Rhein-Main-Gebiet im Gleichwellenbetrieb mit anderen…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Fernmeldeturm_Hohe_Wurzel_%28Wiesbaden%29.jpg/500px-Fernmeldeturm_Hohe_Wurzel_%28Wiesbaden%29.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407068",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-lauterach",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Vorarlberg",
    "originalName": "Sender Lauterach",
    "englishName": "Lauterach Transmitter",
    "localizedNames": {
      "en": "Lauterach Transmitter",
      "de": "Sender Lauterach"
    },
    "locality": "Lauterach",
    "lat": 47.448622,
    "lng": 9.701919,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Lauterach",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "BREGENZ 2"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 116,
      "elevationMeters": 402,
      "structureType": "Stahl (Mast)",
      "owner": "Österreichische Rundfunksender GmbH",
      "yearBuilt": 1933,
      "yearOperational": 1933,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Lauterach ist eine Einrichtung zur Ausstrahlung von UKW-Hörfunkprogrammen…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Sender_Lauterach.JPG/500px-Sender_Lauterach.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1702659",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-lichtenberg",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Oberösterreich",
    "originalName": "Sender Lichtenberg",
    "englishName": "Sender Lichtenberg",
    "localizedNames": {
      "de": "Sender Lichtenberg"
    },
    "locality": "Lichtenberg",
    "lat": 48.384678,
    "lng": 14.254575,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Lichtenberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "LINZ1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 155,
      "elevationMeters": 927,
      "structureType": "Stahl (Mast)",
      "owner": "Österreichische Rundfunksender GmbH",
      "yearBuilt": 1958,
      "yearOperational": 1960,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Lichtenberg ist eine am 17. November 1960 auf dem Lichtenberg bei Linz in Betrieb genommene Sendeanlage der ORS Österreichische Rundfunksender GmbH für Hörfunk und TV. Der interne Name lautet: LINZ1.",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/b/b9/Sender_Lichtenberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "wikidataId": "Q1691310",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-schockl",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Steiermark",
    "originalName": "Sender Schöckl",
    "englishName": "Schöckl Transmitter",
    "localizedNames": {
      "en": "Schöckl Transmitter",
      "de": "Sender Schöckl"
    },
    "locality": "Berg Schöckl bei Sankt Radegund",
    "lat": 47.198311,
    "lng": 15.4654,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Sch%C3%B6ckl",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "GRAZ1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 100,
      "elevationMeters": 1445,
      "structureType": "Stahl (Turm)",
      "owner": "Österreichische Rundfunksender GmbH",
      "yearBuilt": 1955,
      "yearOperational": 1956,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/St._Radegund_bei_Graz_-_Sender_Sch%C3%B6ckl_%28a%29.JPG/500px-St._Radegund_bei_Graz_-_Sender_Sch%C3%B6ckl_%28a%29.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1656015",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-jauerling",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Niederösterreich",
    "originalName": "Sender Jauerling",
    "englishName": "Jauerling transmission tower",
    "localizedNames": {
      "en": "Jauerling transmission tower",
      "de": "Sender Jauerling"
    },
    "locality": "Berg Jauerling bei Maria Laach",
    "lat": 48.334603,
    "lng": 15.338456,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Jauerling",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "ST.PÖLTEN"
      ],
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 952,
      "structureType": "Stahl (Turm)",
      "owner": "Österreichische Rundfunksender GmbH",
      "yearBuilt": 1955,
      "yearOperational": 1958,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Jauerling ist ein Hybridturm der ORS auf dem Jauerling in Niederösterreich, der für die Verbreitung von Hörfunk und TV sowie für den Richtfunk genutzt wird.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Jauerling_-_Sender_%281%29.JPG/500px-Jauerling_-_Sender_%281%29.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1641085",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-pfander",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Vorarlberg",
    "originalName": "Sender Pfänder",
    "englishName": "Sender Pfänder",
    "localizedNames": {
      "en": "Sender Pfänder",
      "de": "Sender Pfänder"
    },
    "locality": "Berg Pfänder bei Lochau",
    "lat": 47.508075,
    "lng": 9.779942,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Pf%C3%A4nder",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "BREGENZ 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 94.7,
      "antennaHeightMeters": 21.6,
      "elevationMeters": 1050,
      "structureType": "Stahl (Turm)",
      "owner": "Österreichische Rundfunksender GmbH",
      "yearBuilt": 1955,
      "yearOperational": 1958,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Pf%C3%A4nder_radio_tower_near_Bregenz.JPG/500px-Pf%C3%A4nder_radio_tower_near_Bregenz.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1395272",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-wachberg",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Niederösterreich",
    "originalName": "Sender Wachberg",
    "englishName": "Sender Wachberg",
    "localizedNames": {
      "de": "Sender Wachberg"
    },
    "locality": "Wachberg bei St. Martin",
    "lat": 48.652532,
    "lng": 14.813451,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Wachberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "WEITRA"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 130,
      "elevationMeters": 931,
      "antennaType": "Oktober 2007",
      "structureType": "Beton/Stahl/Stahlbeton (Turm)",
      "owner": "Österreichische Rundfunksender",
      "yearBuilt": 1968,
      "yearOperational": 1968,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Sender_Wachberg_bei_St_Martin.jpg/500px-Sender_Wachberg_bei_St_Martin.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1534014",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-sonnwendstein",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Niederösterreich",
    "originalName": "Sender Sonnwendstein",
    "englishName": "Sender Sonnwendstein",
    "localizedNames": {
      "en": "Sender Sonnwendstein",
      "de": "Sender Sonnwendstein"
    },
    "locality": "Berg Sonnwendstein bei Schottwien",
    "lat": 47.629028,
    "lng": 15.859111,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Sonnwendstein",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "SEMMERING"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 100,
      "elevationMeters": 1513,
      "structureType": "Stahl (Turm)",
      "owner": "Österreichische Rundfunksender GmbH",
      "yearBuilt": 1957,
      "yearOperational": 1957,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Schottwien_-_Sender_Sonnwendstein.JPG/500px-Schottwien_-_Sender_Sonnwendstein.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1236361",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-wasserturm-wolfersberg",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Wien",
    "originalName": "Wasserturm Wolfersberg",
    "englishName": "Wasserturm Wolfersberg",
    "localizedNames": {
      "de": "Wasserturm Wolfersberg"
    },
    "locality": "Penzing",
    "lat": 48.210616,
    "lng": 16.247136,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Wasserturm_Wolfersberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Penzing_%28Wien%29_-_Wasserturm_Wolfersberg.JPG/500px-Penzing_%28Wien%29_-_Wasserturm_Wolfersberg.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q28025995",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-gaisberg",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Salzburg",
    "originalName": "Sender Gaisberg",
    "englishName": "Gaisberg Transmitter",
    "localizedNames": {
      "en": "Gaisberg Transmitter",
      "de": "Sender Gaisberg"
    },
    "locality": "Gaisberg bei Salzburg",
    "lat": 47.805231,
    "lng": 13.112036,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Gaisberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "SALZBURG 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 100,
      "elevationMeters": 1287,
      "structureType": "Stahl (Turm)",
      "owner": "Österreichische Rundfunksender GmbH",
      "yearBuilt": 1956,
      "yearOperational": 1956,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Gaisberg ist ein Grundnetzsender der ORS GmbH für Hörfunk und TV, der auf dem 1287 m hohen Gaisberg bei Salzburg steht. Der interne Name lautet: SALZBURG 1.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Salzburg_-_Sender_Gaisberg.JPG/500px-Salzburg_-_Sender_Gaisberg.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270229",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-patscherkofel",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Tirol",
    "originalName": "Sender Patscherkofel",
    "englishName": "Patscherkofel Transmitter",
    "localizedNames": {
      "en": "Patscherkofel Transmitter",
      "de": "Sender Patscherkofel"
    },
    "locality": "Berg Patscherkofel bei Patsch",
    "lat": 47.208772,
    "lng": 11.461697,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Patscherkofel",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "INNSBRUCK 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 50,
      "elevationMeters": 2247,
      "structureType": "Stahl (Turm)",
      "owner": "Österreichische Rundfunksender GmbH",
      "yearBuilt": 1954,
      "yearOperational": 1958,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Patscherkofel ist eine Gruppe von Sendeanlagen auf der Spitze des Patscherkofels in den Tuxer Alpen bei Innsbruck. Der Sendeturm ist ein 50 Meter hoher, freistehender Stahlfachwerkturm von ungewöhnlicher…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Sender_Patscherkofel.jpg/500px-Sender_Patscherkofel.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270502",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-donauturm",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Wien",
    "originalName": "Donauturm",
    "englishName": "Donauturm",
    "localizedNames": {
      "ko": "도나우탑",
      "en": "Donauturm",
      "de": "Donauturm"
    },
    "address": "Donauturmstraße, 1210 Wien",
    "locality": "Wien",
    "lat": 48.240236,
    "lng": 16.410094,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Donauturm",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 252,
      "elevationMeters": 164,
      "yearBuilt": 1964,
      "operatingStatus": "active",
      "facilityDescription": "Der Donauturm ist ein Aussichtsturm am Rande des Donauparks im 22. Wiener Gemeindebezirk Donaustadt.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Donauturm_20120714.JPG/500px-Donauturm_20120714.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "https://www.donauturm.at",
      "wikidataId": "Q686544",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-aussichtsturm-pyramidenkogel",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Kärnten",
    "originalName": "Aussichtsturm Pyramidenkogel",
    "englishName": "Pyramidenkogel Tower",
    "localizedNames": {
      "en": "Pyramidenkogel Tower",
      "de": "Aussichtsturm Pyramidenkogel"
    },
    "locality": "Keutschach am See",
    "lat": 46.608953,
    "lng": 14.144869,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Aussichtsturm_Pyramidenkogel",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich",
      "https://de.wikipedia.org/wiki/Sender_Pyramidenkogel",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "Klagenfurt 3"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 100,
      "elevationMeters": 847,
      "antennaType": "2013",
      "structureType": "Holz und Stahl (Turm)",
      "owner": "Pyramidenkogel Infrastruktur GmbH",
      "yearBuilt": 2012,
      "yearOperational": 2013,
      "operatingStatus": "active",
      "facilityDescription": "Der Aussichtsturm Pyramidenkogel ist ein Aussichts- und Sendeturm auf dem 851 m ü. A. hohen Pyramidenkogel südlich des Wörthersees in Kärnten, Österreich.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Keutschach_am_See_-_Aussichtsturm_Pyramidenkogel_%28a%29.JPG/500px-Keutschach_am_See_-_Aussichtsturm_Pyramidenkogel_%28a%29.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q780424",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-kitzbuheler-horn",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Tirol",
    "originalName": "Sender Kitzbüheler Horn",
    "englishName": "Kitzbüheler Horn Transmitter",
    "localizedNames": {
      "en": "Kitzbüheler Horn Transmitter",
      "de": "Sender Kitzbüheler Horn"
    },
    "locality": "Kitzbüheler Horn bei Kitzbühel",
    "lat": 47.475911,
    "lng": 12.429842,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Kitzb%C3%BCheler_Horn",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "Funk Name „KUFSTEIN“"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 102,
      "elevationMeters": 1964,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Österreichische Rundfunksender GmbH",
      "yearBuilt": 1967,
      "yearOperational": 1969,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Kitzbüheler Horn ist ein 102 Meter hoher Sendeturm in Stahlbetonbauweise auf dem Kitzbüheler Horn bei Kitzbühel in Österreich. Der Sendeturm Kitzbüheler Horn hat keinen zylindrischen Schaft.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Kitzb%C3%BCheler_horn.jpg/500px-Kitzb%C3%BCheler_horn.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270379",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-dobratsch",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Kärnten",
    "originalName": "Sender Dobratsch",
    "englishName": "Dobratsch Transmitter Tower",
    "localizedNames": {
      "en": "Dobratsch Transmitter Tower",
      "de": "Sender Dobratsch"
    },
    "locality": "Berg Dobratsch bei Bad Bleiberg",
    "lat": 46.603264,
    "lng": 13.672786,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Dobratsch",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "KLAGENFURT1"
      ],
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 2115,
      "structureType": "Beton/Stahl/Stahlbeton (Turm)",
      "yearBuilt": 1969,
      "yearOperational": 1971,
      "operatingStatus": "active",
      "facilityDescription": "Der Sendeturm Dobratsch ist ein 167 Meter hoher Hybridturm für UKW und Fernsehen auf dem Berg Dobratsch in Kärnten in Österreich auf einer Seehöhe von ca. 2115 m.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Bad_Bleiberg_-_Sender_Dobratsch.JPG/500px-Bad_Bleiberg_-_Sender_Dobratsch.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1417725",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-kahlenberg",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Wien",
    "originalName": "Sender Kahlenberg",
    "englishName": "Kahlenberg Transmitter",
    "localizedNames": {
      "en": "Kahlenberg Transmitter",
      "de": "Sender Kahlenberg"
    },
    "locality": "Wien",
    "lat": 48.276472,
    "lng": 16.333361,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Kahlenberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "WIEN1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 165,
      "antennaHeightMeters": 26,
      "elevationMeters": 484,
      "structureType": "Stahl (Mast)",
      "owner": "Österreichische Rundfunksender GmbH",
      "yearBuilt": 1974,
      "yearOperational": 1974,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Kahlenberg ist ein Grundnetzsender der ORS GmbH auf dem Kahlenberg in Wien-Döbling. Der interne Name des Senders lautet: WIEN1.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/D%C3%B6bling_%28Wien%29_-_Sender_Kahlenberg_%282%29.JPG/500px-D%C3%B6bling_%28Wien%29_-_Sender_Kahlenberg_%282%29.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1416197",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-luxkogel",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Salzburg",
    "originalName": "Sender Luxkogel",
    "englishName": "Sender Luxkogel",
    "localizedNames": {
      "de": "Sender Luxkogel"
    },
    "locality": "Sankt Veit im Pongau",
    "lat": 47.28351,
    "lng": 13.09799,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Luxkogel",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "LEND 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 30,
      "structureType": "Turm",
      "operator": "Austrian Broadcasting Services",
      "owner": "Österreichische Rundfunksender",
      "yearOperational": 1967,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Luxkogel (amtliche Bezeichnung: LEND 1) ist eine Sendeanlage der Österreichischen Rundfunksender GmbH (ORS) auf dem 1824 Meter hohen Berg Luxkogel auf dem Gemeindegebiet von Sankt Veit im Pongau bei Lend.…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Reliefkarte_%C3%96sterreich.png/500px-Reliefkarte_%C3%96sterreich.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q127342421",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-freinberg",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Oberösterreich",
    "originalName": "Sender Freinberg",
    "englishName": "Freinberg Transmitter",
    "localizedNames": {
      "en": "Freinberg Transmitter",
      "ja": "フラインベルク送信機",
      "de": "Sender Freinberg"
    },
    "locality": "Linz",
    "lat": 48.297239,
    "lng": 14.267408,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Freinberg",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "LINZ2"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 127,
      "elevationMeters": 373,
      "structureType": "Stahl (Mast)",
      "owner": "Österreichische Rundfunksender GmbH",
      "yearOperational": 1928,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Freinberg ist eine Rundfunksendeanlage im statistischen Bezirk Freinberg in Linz. Der interne Name des Senders lautet: LINZ2.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Sender_Freinberg_Masttausch.jpg/500px-Sender_Freinberg_Masttausch.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1703067",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-funkturm-wien-arsenal",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Wien",
    "originalName": "Funkturm Wien-Arsenal",
    "englishName": "Funkturm im Arsenal",
    "localizedNames": {
      "en": "Funkturm im Arsenal",
      "ja": "ウィーン・アルセナル電波塔",
      "de": "Funkturm Wien-Arsenal"
    },
    "locality": "Wien",
    "lat": 48.181975,
    "lng": 16.390833,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Funkturm_Wien-Arsenal",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 155,
      "antennaHeightMeters": 100,
      "elevationMeters": 202,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "A1 Telekom Austria",
      "yearBuilt": 1974,
      "yearOperational": 1975,
      "operatingStatus": "active",
      "facilityDescription": "Der 1975 fertiggestellte Funkturm Wien-Arsenal der A1 Telekom Austria (auch als Arsenalturm, Fernmeldeturm Wien-Arsenal, Richtfunkturm Arsenal, abgekürzt RiFu Arsenal, Postturm oder einfach Alfred bekannt) ist ein…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Funkturm_Arsenal_Wien_DSC_7717w.jpg/500px-Funkturm_Arsenal_Wien_DSC_7717w.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1257362",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-hochgitzen",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Salzburg",
    "originalName": "Hochgitzen",
    "englishName": "Hochgitzen",
    "localizedNames": {
      "en": "Hochgitzen",
      "de": "Hochgitzen"
    },
    "locality": "Bergheim",
    "lat": 47.8569,
    "lng": 13.0346,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Hochgitzen",
      "https://de.wikipedia.org/wiki/Liste_der_UKW-H%C3%B6rfunksender_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 676,
      "operatingStatus": "active",
      "facilityDescription": "Der Hochgitzen ist eine Erhebung von 676 m ü. A. Höhe in der Gemeinde Bergheim im Land Salzburg.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/HochgitzenJ01.JPG/500px-HochgitzenJ01.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q21871796",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-aigen-ulrichsberg",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Ulrichsberg",
    "originalName": "Sender Aigen-Ulrichsberg",
    "englishName": "Sender Aigen-Ulrichsberg",
    "localizedNames": {
      "de": "Sender Aigen-Ulrichsberg"
    },
    "locality": "Ulrichsberg",
    "lat": 48.695722,
    "lng": 13.91768,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Aigen-Ulrichsberg",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "AIGEN"
      ],
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 800,
      "structureType": "Stahl (Mast)",
      "owner": "ORS",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Aigen-Ulrichsberg ist eine Sendeanlage für UKW-Rundfunk, digitales Fernsehen sowie Mobilfunk im Bezirk Rohrbach nördlich von Ulrichsberg.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Sender_Aigen-Ulrichsberg_Sendemast_November_2012.JPG/500px-Sender_Aigen-Ulrichsberg_Sendemast_November_2012.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q17592230",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-aldrans",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Tyrol",
    "originalName": "Sender Aldrans",
    "englishName": "Sender Aldrans",
    "localizedNames": {
      "de": "Sender Aldrans"
    },
    "locality": "Aldrans",
    "lat": 47.254444,
    "lng": 11.448611,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Aldrans",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "elevationMeters": 753,
      "structureType": "Anlage",
      "owner": "Österreichischer Rundfunk",
      "yearDecommissioned": 1984,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Aldrans war eine Sendeeinrichtung des österreichischen Rundfunks in Aldrans bei Innsbruck. Sie ging am 2.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Aldrans-_Rinn.jpg/500px-Aldrans-_Rinn.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270060",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-ameisberg",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Atzesberg",
    "originalName": "Ameisberg",
    "englishName": "Ameisberg",
    "localizedNames": {
      "en": "Ameisberg",
      "zhTW": "阿邁斯貝格山",
      "de": "Ameisberg"
    },
    "locality": "Atzesberg",
    "lat": 48.554944,
    "lng": 13.833778,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Ameisberg_(S%C3%BCdliche_B%C3%B6hmerwaldausl%C3%A4ufer)",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "elevationMeters": 941,
      "operatingStatus": "active",
      "facilityDescription": "Der Ameisberg (941 m) ist ein Berg im Westen des oberösterreichischen Mühlviertels und die höchste Erhebung des so genannten Ameisbergzugs (östlich des Rannatals). Er liegt auf dem Gebiet der Gemeinde Atzesberg.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Ameisberg.jpg/500px-Ameisberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q460775",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-bisamberg",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Floridsdorf",
    "originalName": "Sender Bisamberg",
    "englishName": "Sendeanlage Bisamberg",
    "localizedNames": {
      "en": "Sendeanlage Bisamberg",
      "de": "Sender Bisamberg"
    },
    "address": "Senderstraße",
    "locality": "Berg Bisamberg bei Floridsdorf",
    "lat": 48.3112,
    "lng": 16.384,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Bisamberg",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "mediumwave-transmitter",
      "elevationMeters": 308,
      "structureType": "Anlage",
      "owner": "Österreichische Rundfunksender",
      "yearDecommissioned": 2008,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Bisamberg war eine Sendeanlage für Mittelwelle (MW) auf dem Bisamberg an der Grenze zwischen Wien und Niederösterreich. Er lag auf einer Höhe von 308 m ü.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Sender_Bisamberg_01_II.jpg/500px-Sender_Bisamberg_01_II.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q875259",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-funkstation-deutsch-altenburg",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Bad Deutsch-Altenburg",
    "originalName": "Funkstation Deutsch-Altenburg",
    "englishName": "Deutsch-Altenburg transmitter",
    "localizedNames": {
      "en": "Deutsch-Altenburg transmitter",
      "de": "Funkstation Deutsch-Altenburg"
    },
    "locality": "Bad Deutsch-Altenburg",
    "lat": 48.101321,
    "lng": 16.912752,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Funkstation_Deutsch-Altenburg",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "elevationMeters": 179,
      "structureType": "Anlage",
      "operatingStatus": "active",
      "facilityDescription": "Die Funkstation Deutsch-Altenburg war eine große Sendeanlage für kommerziellen Lang- und Kurzwellenfunk in Bad Deutsch-Altenburg, Radiostraße 1, in Niederösterreich. Sie wurde unter anderem über Initiative des…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/1963_Sendestation.JPG/500px-1963_Sendestation.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1418961",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-dobl",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Dobl-Zwaring",
    "originalName": "Sender Dobl",
    "englishName": "Dobl Transmitter",
    "localizedNames": {
      "en": "Dobl Transmitter",
      "de": "Sender Dobl"
    },
    "address": "Am Sendergrund 15",
    "locality": "Dobl",
    "lat": 46.949994,
    "lng": 15.380017,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Dobl",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "mediumwave-transmitter",
      "structureHeightMeters": 156,
      "elevationMeters": 349,
      "structureType": "Stahl (Mast)",
      "owner": "Gemeinde Dobl-Zwaring",
      "yearBuilt": 1939,
      "yearOperational": 1942,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Dobl war eine Mittelwellen-Sendeanlage in Dobl, 14 km südwestlich von Graz, die 1939 bis 1941 erbaut wurde und 1941 im angeschlossenen Österreich in Betrieb ging. Geplant wurde die Anlage von Walther…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Dobl_Sender_komplett.jpg/500px-Dobl_Sender_komplett.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1263759",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-erdfunkstelle-aflenz",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Aflenz",
    "originalName": "Erdfunkstelle Aflenz",
    "englishName": "Erdfunkstelle Aflenz",
    "localizedNames": {
      "en": "Erdfunkstelle Aflenz",
      "de": "Erdfunkstelle Aflenz"
    },
    "locality": "Aflenz",
    "lat": 47.55435,
    "lng": 15.29253,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Erdfunkstelle_Aflenz",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "structureType": "Anlage",
      "yearBuilt": 1980,
      "operatingStatus": "active",
      "facilityDescription": "Die Erdfunkstelle Aflenz ist die einzige Erdfunkstelle Österreichs. Betreiber ist die A1 Telekom Austria.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Reliefkarte_%C3%96sterreich.png/500px-Reliefkarte_%C3%96sterreich.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q15110392",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-haarberg",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Golling an der Salzach",
    "originalName": "Haarberg",
    "englishName": "Haarberg",
    "localizedNames": {
      "en": "Haarberg",
      "zhTW": "哈爾貝格山",
      "de": "Haarberg"
    },
    "locality": "Golling an der Salzach",
    "lat": 47.595215,
    "lng": 13.189572,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Haarberg_(Osterhorngruppe)",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "elevationMeters": 688,
      "operatingStatus": "active",
      "wikidataId": "Q17322075",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-hallein-zinkenkogel",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Hallein",
    "originalName": "Sender Hallein-Zinkenkogel",
    "englishName": "Sender Hallein-Zinkenkogel",
    "localizedNames": {
      "de": "Sender Hallein-Zinkenkogel"
    },
    "locality": "Berg Zinkenkopf bei Hallein",
    "lat": 47.649186,
    "lng": 13.088853,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hallein-Zinkenkogel",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "HALLEIN"
      ],
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 1300,
      "structureType": "Mast",
      "owner": "Österreichische Rundfunksender GmbH",
      "operatingStatus": "active",
      "facilityDescription": "Auf dem Zinkenkogel bei Hallein steht ein Sendemast der ORS. Er dient als Füllsender für Rundfunkprogramme in der südlichen Stadt Salzburg, dem südlichen Flachgau und dem nördlichen Tennengau. Er wurde deshalb…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Sender_Hallein-Zinkenkogel.JPG/500px-Sender_Hallein-Zinkenkogel.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270246",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-radio-hekaphon",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "AT",
    "originalName": "Radio Hekaphon",
    "englishName": "Radio Hekaphon",
    "localizedNames": {
      "en": "Radio Hekaphon",
      "de": "Radio Hekaphon"
    },
    "locality": "Währinger Straße 59 in Alsergrund",
    "lat": 48.223301,
    "lng": 16.351465,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Radio_Hekaphon",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "mediumwave-transmitter",
      "structureType": "Anlage",
      "yearBuilt": 1923,
      "yearDecommissioned": 1924,
      "operatingStatus": "historical",
      "facilityDescription": "Radio Hekaphon war der erste Hörfunksender Österreichs. Es war ein auf private Initiative entstandener und von 1923 bis 1924 erfolgreich funktionierender Versuchssender zur Ausstrahlung eines gestalteten Sprach- und…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Reliefkarte_%C3%96sterreich.png/500px-Reliefkarte_%C3%96sterreich.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q11907411",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-heuberg",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Forchtenstein",
    "originalName": "Sender Heuberg",
    "englishName": "Sender Heuberg",
    "localizedNames": {
      "de": "Sender Heuberg"
    },
    "locality": "Heuberg bei Forchtenstein",
    "lat": 47.698286,
    "lng": 16.305272,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Heuberg",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "MATTERSBURG"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 80,
      "antennaHeightMeters": 29,
      "elevationMeters": 735,
      "structureType": "Stahl (Turm)",
      "owner": "Österreichische Rundfunksender GmbH",
      "yearBuilt": 1981,
      "yearOperational": 1981,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Heuberg, seltener Mattersburg-Heuberg, ist eine Sendeeinrichtung des ORS. Die im Gemeindegebiet von Forchtenstein knapp unterhalb der höchsten Erhebung des Rosaliengebirges, am Heuberg, gelegene Anlage…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Sender_Heuberg_%28Rosalia%29.jpg/500px-Sender_Heuberg_%28Rosalia%29.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270279",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-heuberg-2",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Stans",
    "originalName": "Sender Heuberg",
    "englishName": "Sender Heuberg (Tirol)",
    "localizedNames": {
      "de": "Sender Heuberg"
    },
    "locality": "Stans",
    "lat": 47,
    "lng": 11,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Heuberg_(Tirol)",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "SCHWAZ2"
      ],
      "facilityType": "fm-broadcast-transmitter",
      "structureType": "Anlage",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Heuberg steht nordöstlich von Schwaz (auf dem Heuberg / in der Gemeinde Stans) und deckt den Großraum Schwaz ab. Der Senderinhaber ist privat.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Reliefkarte_%C3%96sterreich.png/500px-Reliefkarte_%C3%96sterreich.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q23692077",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-hohe-salve",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Hopfgarten im Brixental",
    "originalName": "Sender Hohe Salve",
    "englishName": "Sender Hohe Salve",
    "localizedNames": {
      "de": "Sender Hohe Salve"
    },
    "locality": "Hopfgarten im Brixental",
    "lat": 47.464511,
    "lng": 12.20295,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hohe_Salve",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "broadcast-tower",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Hohe Salve (amtliche Bezeichnung: HOPFGARTEN 1) ist eine Sendeanlage der Österreichischen Rundfunksender GmbH (ORS) auf dem 1828 Meter hohen Berg Hohe Salve in Tirol, auf dem Gebiet der Gemeinde Hopfgarten…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Hohe_Salve_%E2%80%94_Sendemast.jpg/500px-Hohe_Salve_%E2%80%94_Sendemast.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q62034828",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-inntal",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Ebbs",
    "originalName": "Sender Inntal",
    "englishName": "Sender Inntal",
    "localizedNames": {
      "de": "Sender Inntal"
    },
    "locality": "Inntal",
    "lat": 47.630833,
    "lng": 12.243333,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Inntal",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 723,
      "structureType": "Anlage",
      "owner": "Bayerischer Rundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Inntal ist eine Sendeanlage des Bayerischen Rundfunks. Er befindet sich auf der österreichischen Seite des Inntals östlich der Gemeinde Ebbs.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Reliefkarte_%C3%96sterreich.png/500px-Reliefkarte_%C3%96sterreich.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q15128273",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-jochgrabenberg",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Pressbaum",
    "originalName": "Jochgrabenberg",
    "englishName": "Jochgrabenberg",
    "localizedNames": {
      "en": "Jochgrabenberg",
      "zhTW": "約赫格拉本貝格山",
      "de": "Jochgrabenberg"
    },
    "locality": "Pressbaum",
    "lat": 48.153056,
    "lng": 16.016389,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Jochgrabenberg",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "elevationMeters": 645,
      "operatingStatus": "active",
      "facilityDescription": "Der Jochgrabenberg ist mit 645 m ü. A. der höchste Punkt im Gemeindegebiet von Pressbaum in Niederösterreich.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Jochgrabenberg-von-Eichgraben.jpg/500px-Jochgrabenberg-von-Eichgraben.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q19286687",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-klangturm-st-polten",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "St. Pölten",
    "originalName": "Klangturm St. Pölten",
    "englishName": "Klangturm",
    "localizedNames": {
      "en": "Klangturm",
      "de": "Klangturm"
    },
    "address": "Infocenter, Kulturbezirk 1, 3100 St. Pölten",
    "locality": "St. Pölten",
    "lat": 48.200694,
    "lng": 15.632694,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Klangturm",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "owner": "Land Niederösterreich",
      "yearBuilt": 1997,
      "operatingStatus": "active",
      "facilityDescription": "Der Klangturm ist eines der Wahrzeichen von St. Pölten und je nach Definition das höchste oder – nach dem Dom – das zweithöchste Gebäude der Stadt.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/13-04-13-st-poelten-landhausviertel-526.jpg/500px-13-04-13-st-poelten-landhausviertel-526.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "http://www.klangturm.at",
      "wikidataId": "Q1744339",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-kronstorf",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Hargelsberg",
    "originalName": "Sender Kronstorf",
    "englishName": "Kronstorf Transmission Mast",
    "localizedNames": {
      "en": "Kronstorf Transmission Mast",
      "ja": "クロンシュトルフ送信機",
      "de": "Sender Kronstorf"
    },
    "locality": "Kronstorf",
    "lat": 48.160278,
    "lng": 14.448056,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Kronstorf",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "structureHeightMeters": 137,
      "elevationMeters": 287,
      "structureType": "Stahl (Mast)",
      "owner": "Österreichischer Rundfunk",
      "yearBuilt": 1950,
      "yearOperational": 1952,
      "yearDecommissioned": 1995,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Kronstorf war eine Sendeeinrichtung für Mittelwelle in der Nähe von Kronstorf in Oberösterreich. Er enthielt 1950/1952 bis 1956 den höchsten Sendemast Europas.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Sender-Kronstorf_vmtl-1994_II.jpg/500px-Sender-Kronstorf_vmtl-1994_II.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270386",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-larchkopf",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Strass im Zillertal",
    "originalName": "Larchkopf",
    "englishName": "Larchkopf (Tuxer Alpen)",
    "localizedNames": {
      "zhTW": "拉爾赫山",
      "de": "Larchkopf"
    },
    "locality": "Strass im Zillertal",
    "lat": 47.378056,
    "lng": 11.816111,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Larchkopf_(Tuxer_Alpen)",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "mediumwave-transmitter",
      "elevationMeters": 1375,
      "operatingStatus": "active",
      "facilityDescription": "Der Larchkopf (älter auch Lerchkopf) ist ein 1375 m ü. A. hoher Berg bei Strass im Zillertal am Ausgang des Zillertals in das Unterinntal in Nordtirol.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Larchkopf_mit_Schlitters.JPG/500px-Larchkopf_mit_Schlitters.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q20190993",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-lienz",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Lienz",
    "originalName": "Sender Lienz",
    "englishName": "Sender Lienz",
    "localizedNames": {
      "de": "Sender Lienz"
    },
    "locality": "Lienz",
    "lat": 46.83393,
    "lng": 12.76445,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Lienz",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "mediumwave-transmitter",
      "structureHeightMeters": 104,
      "structureType": "Stahl (Mast)",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Lienz war eine Sendeeinrichtung des ORF in Lienz für Mittelwelle, welche 1958 in Betrieb ging. Der Sender Lienz strahlte das 1.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Reliefkarte_%C3%96sterreich.png/500px-Reliefkarte_%C3%96sterreich.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q16294628",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-liesing",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Liesing",
    "originalName": "Sender Liesing",
    "englishName": "Sender Liesing",
    "localizedNames": {
      "en": "Sender Liesing",
      "de": "Sender Liesing"
    },
    "locality": "Wien-Liesing",
    "lat": 48.136064,
    "lng": 16.296506,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Liesing",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "Wien 8 Liesing",
        "WIEN 8"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 80,
      "elevationMeters": 218,
      "structureType": "Stahl (Mast)",
      "owner": "Österreichische Rundfunksender GmbH",
      "yearBuilt": 2012,
      "yearOperational": 2012,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Liesing ist ein Sendeturm im Wiener Gemeindebezirk Liesing, der 2012 errichtet wurde und am 19. November 2012 in Betrieb genommen wurde.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Sender_Liesing_2.JPG/500px-Sender_Liesing_2.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q15128286",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-moosbrunn",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Moosbrunn",
    "originalName": "Sender Moosbrunn",
    "englishName": "Moosbrunn transmitter",
    "localizedNames": {
      "en": "Moosbrunn transmitter",
      "de": "Sender Moosbrunn"
    },
    "locality": "Moosbrunn",
    "lat": 48.0067,
    "lng": 16.46205,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Moosbrunn",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "structureType": "Anlage",
      "owner": "Österreichische Rundfunksender GmbH (ORS)",
      "yearDecommissioned": 2025,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Moosbrunn war eine Großsendeanlage der Österreichischen Rundfunksender GmbH (ORS) in unmittelbarer Nachbarschaft zur Ortschaft Moosbrunn in Niederösterreich. Die Sendeanlage gehörte zu den…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Drehbare_Hochleistungsrichtantenne_ORF_Moosbrunn.JPG/500px-Drehbare_Hochleistungsrichtantenne_ORF_Moosbrunn.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1475439",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-mugel",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Niklasdorf",
    "originalName": "Mugel",
    "englishName": "Mugel",
    "localizedNames": {
      "en": "Mugel",
      "de": "Mugel"
    },
    "locality": "Niklasdorf",
    "lat": 47.358444,
    "lng": 15.188322,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Mugel",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "elevationMeters": 1630,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Mugel_von_Wetterkogel.jpg/500px-Mugel_von_Wetterkogel.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1557931",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sendemast-pfaffenwald",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Maria Rain",
    "originalName": "Sendemast Pfaffenwald",
    "englishName": "Sender Pfaffenwald",
    "localizedNames": {
      "de": "Sender Pfaffenwald"
    },
    "locality": "Maria Rain",
    "lat": 46.566881,
    "lng": 14.365519,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Pfaffenwald",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "KLAGENFURT 2"
      ],
      "facilityType": "radio-mast",
      "structureHeightMeters": 126,
      "elevationMeters": 853,
      "structureType": "Stahl (Mast)",
      "owner": "Österreichischer Rundfunk",
      "yearBuilt": 1959,
      "yearOperational": 1959,
      "yearDecommissioned": 2009,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sendemast Pfaffenwald war ein 126 Meter hoher, abgespannter Stahlfachwerkmast mit dreieckigem Querschnitt in einem Waldgebiet östlich von Strantschitschach, einem Ort der Gemeinde von Maria Rain, der zur…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Reliefkarte_%C3%96sterreich.png/500px-Reliefkarte_%C3%96sterreich.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270506",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-reichenau-raxalpe",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "AT",
    "originalName": "Sender Reichenau Raxalpe",
    "englishName": "Sender Reichenau Raxalpe",
    "localizedNames": {
      "de": "Sender Reichenau Raxalpe"
    },
    "locality": "Rax",
    "lat": 47.71821,
    "lng": 15.77886,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Reichenau_Raxalpe",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "Reichenau Raxalpe"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureType": "Stahl (Mast)",
      "owner": "Österreichische Rundfunksender GmbH",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Reichenau Raxalpe ist ein Füllsender der Österreichischen Rundfunksender GmbH (ORS) auf der Rax in Niederösterreich. Der Standort versorgt die Umgebung und Ortschaften wie Reichenau und Gloggnitz mit…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Bergstation_Raxseilbahn_und_Sender_Reichenau_an_der_Rax-DSC_5208w.jpg/500px-Bergstation_Raxseilbahn_und_Sender_Reichenau_an_der_Rax-DSC_5208w.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q57015798",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-rundfunksender-salzburg-monchsberg",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Salzburg",
    "originalName": "Rundfunksender Salzburg-Mönchsberg",
    "englishName": "Sender Salzburg-Mönchsberg",
    "localizedNames": {
      "de": "Rundfunksender Salzburg-Mönchsberg"
    },
    "locality": "Mönchsberg in Salzburg",
    "lat": 47.801411,
    "lng": 13.037759,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Salzburg-M%C3%B6nchsberg",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "mediumwave-transmitter",
      "structureHeightMeters": 70,
      "elevationMeters": 501,
      "structureType": "Stahl (Mast)",
      "yearBuilt": 1930,
      "yearOperational": 1930,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Salzburg-Mönchsberg war ein Rundfunksender für Mittelwelle auf dem Mönchsberg in Salzburg neben der Aussichtswarte. Er ging 1930 in Betrieb und verwendete als Sendeantenne einen gegen Erde isolierten,…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Reliefkarte_%C3%96sterreich.png/500px-Reliefkarte_%C3%96sterreich.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2176227",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-salzburg-moosstra-e",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Salzburg",
    "originalName": "Sender Salzburg-Moosstraße",
    "englishName": "Sender Salzburg-Moosstraße",
    "localizedNames": {
      "de": "Rundfunksender Salzburg-Moosstraße"
    },
    "locality": "Salzburg",
    "lat": 47.770028,
    "lng": 13.021081,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Salzburg-Moosstra%C3%9Fe",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "mediumwave-transmitter",
      "structureHeightMeters": 60,
      "elevationMeters": 474,
      "structureType": "Metall (Mast)",
      "yearBuilt": 1950,
      "yearOperational": 1952,
      "yearDecommissioned": 1981,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Salzburg-Moosstraße war ein Rundfunksender für Mittelwellenrundfunk, der von 1950 bis 1952 als Ersatz für den Sender Salzburg-Mönchsberg errichtet wurde. Er ging am 1.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Reliefkarte_%C3%96sterreich.png/500px-Reliefkarte_%C3%96sterreich.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1749693",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-st-peter",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Graz",
    "originalName": "Sender St. Peter",
    "englishName": "Sender St. Peter",
    "localizedNames": {
      "de": "Rundfunksender Sankt Peter"
    },
    "locality": "Graz-St. Peter",
    "lat": 47.05406,
    "lng": 15.4656,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_St._Peter",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "facilityType": "mediumwave-transmitter",
      "structureType": "Anlage",
      "yearDecommissioned": 1940,
      "operatingStatus": "historical",
      "wikidataId": "Q2176229",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-stiglreith",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Oberperfuss",
    "originalName": "Sender Stiglreith",
    "englishName": "Sender Stiglreith",
    "localizedNames": {
      "de": "Sender Stiglreith"
    },
    "locality": "Stiglreith (Stubaier Alpen)",
    "lat": 47.23768,
    "lng": 11.22,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Stiglreith",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich"
    ],
    "details": {
      "formerNames": [
        "INZING2"
      ],
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 1380,
      "structureType": "Turm",
      "owner": "privat",
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Rangger_K%C3%B6pfl_von_Nordwesten.JPG/500px-Rangger_K%C3%B6pfl_von_Nordwesten.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q21523362",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-untersberg",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Grödig",
    "originalName": "Sender Untersberg",
    "englishName": "Sender Untersberg",
    "localizedNames": {
      "de": "Sender Untersberg"
    },
    "locality": "Untersberg bei Salzburg",
    "lat": 47.723,
    "lng": 13.009,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Untersberg",
      "https://de.wikipedia.org/wiki/Kategorie:Sendeanlage_in_%C3%96sterreich",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "SALZBURG 2"
      ],
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 1805,
      "structureType": "Anlage",
      "owner": "Bayerischer Rundfunk",
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Untersberg_Geiereck.jpg/500px-Untersberg_Geiereck.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1262525",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-be-sendeturm-bol-d-air",
    "countryCode": "BE",
    "continent": "Europe",
    "region": "Seraing",
    "originalName": "Sendeturm Bol d’Air",
    "englishName": "Sendeturm Bol d’Air",
    "localizedNames": {
      "de": "Sendeturm Bol d'Air"
    },
    "locality": "All. du Bol d’Air 29, 4102 Ougrée",
    "lat": 50.578618,
    "lng": 5.552126,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sendeturm_Bol_d%E2%80%99Air",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Tour émettrice du Bol d’Air"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 210,
      "elevationMeters": 255,
      "structureType": "Stahl (Fernseh)",
      "owner": "RTBF",
      "operatingStatus": "active",
      "facilityDescription": "Der Sendeturm Bol d’Air, auch Sender Lüttich genannt, ist ein 210 Meter hoher Stahlfachwerkturm für UKW und TV in der Nähe von Ougrée, Lüttich in Belgien. Durch die frühere analoge Ausstrahlung auf Kanal 3 im…",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/9/96/Sendetuerm_vum_Bol_d%27Air.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "wikidataId": "Q13105012",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-be-sender-wavre",
    "countryCode": "BE",
    "continent": "Europe",
    "region": "Wavre",
    "originalName": "Sender Wavre",
    "englishName": "Wavre transmitter",
    "localizedNames": {
      "en": "Wavre transmitter",
      "de": "Sender Wavre"
    },
    "locality": "Wavre",
    "lat": 50.7428,
    "lng": 4.5841,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Wavre",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Émetteur de Wavre"
      ],
      "facilityType": "shortwave-transmitter",
      "structureHeightMeters": 232,
      "elevationMeters": 105,
      "structureType": "Stahl (Turm)",
      "owner": "RTBF",
      "yearBuilt": 1983,
      "yearOperational": 1983,
      "operatingStatus": "inactive",
      "facilityDescription": "Der Sender Wavre ist eine Sendeanlage, die seit dem Jahr 1952 für Hörfunk und Fernsehen in der Nähe der belgischen Stadt Wavre, Wallonische Region betrieben wird.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Emetteur_de_Wavre.jpg/500px-Emetteur_de_Wavre.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q16902972",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-be-sendeturm-sint-pieters-leeuw",
    "countryCode": "BE",
    "continent": "Europe",
    "region": "Sint-Pieters-Leeuw",
    "originalName": "Sendeturm Sint-Pieters-Leeuw",
    "englishName": "Sint-Pieters-Leeuw Tower",
    "localizedNames": {
      "en": "Sint-Pieters-Leeuw Tower",
      "zhCN": "圣彼得斯-莱乌塔",
      "zhTW": "聖彼得斯-萊烏塔",
      "de": "Sendeturm Sint-Pieters-Leeuw"
    },
    "locality": "Sint-Pieters-Leeuw",
    "lat": 50.767817,
    "lng": 4.224258,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sendeturm_Sint-Pieters-Leeuw",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen",
      "https://en.wikipedia.org/wiki/Sint-Pieters-Leeuw_Tower"
    ],
    "details": {
      "formerNames": [
        "VRT-toren van Sint-Pieters-Leeuw"
      ],
      "facilityType": "television-broadcast-tower",
      "structureHeightMeters": 302,
      "elevationMeters": 51,
      "structureType": "Beton (Fernseh)",
      "owner": "Norkring",
      "yearBuilt": 1996,
      "operatingStatus": "active",
      "facilityDescription": "Der Sendeturm Sint-Pieters-Leeuw, auch VRT-Turm genannt, ist ein 302 Meter hoher, für die Öffentlichkeit nicht zugänglicher Fernsehturm in Sint-Pieters-Leeuw in Belgien, der 1997 errichtet wurde. Der Fernsehturm…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/VRT_Toren%2C_Belgium.jpg/500px-VRT_Toren%2C_Belgium.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q386393",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-be-sendeturm-namur-profondeville",
    "countryCode": "BE",
    "continent": "Europe",
    "region": "Profondeville",
    "originalName": "Sendeturm Namur-Profondeville",
    "englishName": "Communicatoetoren Namur-Profondeville",
    "localizedNames": {
      "en": "Communicatoetoren Namur-Profondeville",
      "de": "Sendeturm Namur-Profondeville"
    },
    "locality": "Profondeville",
    "lat": 50.354952,
    "lng": 4.859411,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sendeturm_Namur-Profondeville",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "operatingStatus": "active",
      "facilityDescription": "Der Fernsehturm Namur-Profondeville ist ein 163 Meter hoher Sendeturm in Stahlfachwerkbauweise in Profondeville bei Namur im südbelgischen Wallonien. Er hat ein Gewicht von 150 Tonnen.",
      "wikidataId": "Q2270771",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-be-sender-raeren-petergensfeld",
    "countryCode": "BE",
    "continent": "Europe",
    "region": "Raeren",
    "originalName": "Sender Raeren-Petergensfeld",
    "englishName": "Sender Raeren-Petergensfeld",
    "localizedNames": {
      "de": "Sender Raeren-Petergensfeld"
    },
    "locality": "Raeren",
    "lat": 50.653172,
    "lng": 6.168494,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Raeren-Petergensfeld",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "structureHeightMeters": 90,
      "elevationMeters": 451,
      "structureType": "Stahl (Turm)",
      "owner": "BRF",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Raeren-Petergensfeld liegt im Raerener Ortsteil Petergensfeld, Belgien nahe der deutschen Grenze bei Roetgen. Die Turmhöhe beträgt 90 m und die Standorthöhe 451 m.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Sender_Raeren-Petergensfeld.jpg/500px-Sender_Raeren-Petergensfeld.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270519",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-be-wasserturm-mechelen-zuid",
    "countryCode": "BE",
    "continent": "Europe",
    "region": "Mechelen",
    "originalName": "Wasserturm Mechelen-Zuid",
    "englishName": "Mechelen-Zuid Water Tower",
    "localizedNames": {
      "en": "Mechelen-Zuid Water Tower",
      "de": "Wasserturm Mechelen-Zuid"
    },
    "address": "Kruisbaan, Mechelen",
    "locality": "Mechelen",
    "lat": 51.010915,
    "lng": 4.463197,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Wasserturm_Mechelen-Zuid",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Watertoren Mechelen-Zuid"
      ],
      "facilityType": "fm-broadcast-transmitter",
      "structureHeightMeters": 143,
      "structureType": "Beton (Turm)",
      "yearBuilt": 1979,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Watertoren_Mechelen-Zuid.jpg/500px-Watertoren_Mechelen-Zuid.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407183",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-ba-sender-donje-mostre",
    "countryCode": "BA",
    "continent": "Europe",
    "region": "Visoko",
    "originalName": "Sender Donje Moštre",
    "englishName": "Donje Moštre transmitter",
    "localizedNames": {
      "en": "Donje Moštre transmitter",
      "de": "Sender Donje Moštre"
    },
    "locality": "Visoko",
    "lat": 44.025,
    "lng": 18.141389,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Donje_Mo%C5%A1tre",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 245,
      "elevationMeters": 405,
      "structureType": "Stahl (Mast)",
      "yearBuilt": 1969,
      "yearOperational": 1969,
      "yearDecommissioned": 2010,
      "operatingStatus": "historical",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/AroundPorjecani.jpg/500px-AroundPorjecani.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270208",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-bg-sender-kaliakra",
    "countryCode": "BG",
    "continent": "Europe",
    "region": "BG",
    "originalName": "Sender Kaliakra",
    "englishName": "Kaliakra transmitter",
    "localizedNames": {
      "en": "Kaliakra transmitter",
      "de": "Sender Kaliakra"
    },
    "lat": 43.386111,
    "lng": 28.425,
    "coordinateAccuracy": "exact",
    "coordinateSource": "Wikidata (P625)",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Kaliakra",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "mediumwave-transmitter",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Kaliakra ist eine riesige, nie in Betrieb genommene Sendeanlage für Mittelwellenrundfunk, welche ab 1988 von der Sowjetunion am Kap Kaliakra in Bulgarien als Relaisstation für den südosteuropäischen Raum…",
      "wikidataId": "Q514675",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-bg-sender-wakarel",
    "countryCode": "BG",
    "continent": "Europe",
    "region": "BG",
    "originalName": "Sender Wakarel",
    "englishName": "Vakarel radio transmitter",
    "localizedNames": {
      "en": "Vakarel radio transmitter",
      "de": "Sender Wakarel"
    },
    "locality": "Ichtiman-Wakarel",
    "lat": 42.55,
    "lng": 23.71667,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Wakarel",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureType": "Stahl (Mast)",
      "owner": "Bulgarischer Nationaler Hörfunk",
      "yearBuilt": 1937,
      "yearOperational": 1937,
      "yearDecommissioned": 2014,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Vakarel (bulgarisch Предавател Вакарел/Predawatel Wakarel) ist eine ehemalige große Sendeanlage für Lang- und Mittelwelle in der Nähe von Wakarel in Bulgarien. Der Sender Vakarel verfügte über einen…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Vakareltower.JPG/500px-Vakareltower.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1781933",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-dk-sender-rangstrup",
    "countryCode": "DK",
    "continent": "Europe",
    "region": "Tønder Municipality",
    "originalName": "Sender Rangstrup",
    "englishName": "Sender Rangstrup",
    "localizedNames": {
      "de": "Sender Rangstrup"
    },
    "address": "Gl. Tøndervej 28, Rangstrup, 6534 Agerskov",
    "locality": "Agerskov Sogn (Tønder Kommune)",
    "lat": 55.122822,
    "lng": 9.186148,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Rangstrup",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 221,
      "elevationMeters": 79,
      "structureType": "Stahl (Turm)",
      "owner": "Danmarks Radio",
      "yearBuilt": 1957,
      "yearOperational": 1957,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Rangstrup ist ein Grundnetzsender des dänischen Rundfunks Danmarks Radio. Er befindet sich drei Kilometer östlich der Gemeinde Aggerschau in Sønderjylland.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Rangstrupsenderen.jpg/500px-Rangstrupsenderen.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270539",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-dk-sender-gladsaxe",
    "countryCode": "DK",
    "continent": "Europe",
    "region": "Gladsaxe Municipality",
    "originalName": "Sender Gladsaxe",
    "englishName": "Sender Gladsaxe",
    "localizedNames": {
      "de": "Sender Gladsaxe"
    },
    "locality": "Gladsaxe Sogn (Gladsaxe Kommune)",
    "lat": 55.734778,
    "lng": 12.491751,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Gladsaxe",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 206,
      "elevationMeters": 48,
      "structureType": "Stahl (Mast)",
      "owner": "Danmarks Radio",
      "yearBuilt": 1955,
      "yearOperational": 1955,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Gladsaxe ist ein Grundnetzsender des dänischen Rundfunks Danmarks Radio, der sich im Stadtgebiet der Kommune Kommune Gladsaxe 10 Kilometer nordwestlich der dänischen Hauptstadt Kopenhagen befindet. Die…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Gladsaxesenderen.jpg/500px-Gladsaxesenderen.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q6335696",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-dk-sender-funen",
    "countryCode": "DK",
    "continent": "Europe",
    "region": "Faaborg-Midtfyn Municipality",
    "originalName": "Sender Fünen",
    "englishName": "Sender Fünen",
    "localizedNames": {
      "de": "Sender Fünen"
    },
    "locality": "Sønder Højrup Sogn (Faaborg-Midtfyn Kommune)",
    "lat": 55.28309,
    "lng": 10.474751,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_F%C3%BCnen",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 221,
      "elevationMeters": 88,
      "structureType": "Stahl (Mast)",
      "owner": "Danmarks Radio",
      "yearBuilt": 1955,
      "yearOperational": 1955,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Fünen ist der Grundnetzsender für die Insel Fünen in Dänemark. Der 221 Meter hohe abgespannte Sendemast, der dem dänischen Rundfunk Danmarks Radio gehört, befindet sich in der Gemeinde Sønder Højrup, zehn…",
      "wikidataId": "Q15128250",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-dk-sender-kalundborg",
    "countryCode": "DK",
    "continent": "Europe",
    "region": "Kalundborg Municipality",
    "originalName": "Sender Kalundborg",
    "englishName": "Kalundborg Transmitter",
    "localizedNames": {
      "en": "Kalundborg Transmitter",
      "de": "Sender Kalundborg"
    },
    "locality": "Vor Frue Sogn (Kalundborg Kommune)",
    "lat": 55.6775,
    "lng": 11.0692,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Kalundborg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "antennaType": "2008/2008",
      "structureType": "Anlage",
      "owner": "Danmarks Radio",
      "yearBuilt": 1927,
      "yearDecommissioned": 2023,
      "operatingStatus": "historical",
      "facilityDescription": "Der Radiosender Kalundborg bei der gleichnamigen Stadt auf der dänischen Insel Seeland war ein auch in Deutschland empfangbarer Langwellensender und ist heute noch ein Füllsender für die Stadt Kalundborg.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Kalundborg-mediumwave-base.swn.jpg/500px-Kalundborg-mediumwave-base.swn.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1424685",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fremersbergturm",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Fremersbergturm",
    "englishName": "Fremersberg Tower",
    "localizedNames": {
      "en": "Fremersberg Tower",
      "ja": "フレーマースベルク塔",
      "de": "Fremersbergturm"
    },
    "locality": "Baden-Baden",
    "lat": 48.752761,
    "lng": 8.202344,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fremersbergturm",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Sender Baden-Baden (Fremersberg)",
        "Funkübertragungsstelle Baden-Baden 5"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 85.2,
      "elevationMeters": 523,
      "structureType": "Beton/Stahlbeton (Turm)",
      "yearBuilt": 1961,
      "yearOperational": 1961,
      "operatingStatus": "active",
      "facilityDescription": "Der Fremersbergturm ist ein 85 Meter hoher Fernmelde- und Aussichtsturm der Deutschen Funkturm. Er wurde 1961 auf dem 525,1 m ü.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Sender_Fremersberg_%28Baden-Baden%29.png/500px-Sender_Fremersberg_%28Baden-Baden%29.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1455191",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-bodenseesender",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Bodenseesender",
    "englishName": "Bodenseesender",
    "localizedNames": {
      "en": "Bodenseesender",
      "de": "Bodenseesender"
    },
    "locality": "Meßkirch-Rohrdorf",
    "lat": 48.0226,
    "lng": 9.1194,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Bodenseesender",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 650,
      "antennaType": "/1982",
      "structureType": "Anlage",
      "owner": "Südwestrundfunk",
      "yearDecommissioned": 2012,
      "operatingStatus": "historical",
      "facilityDescription": "Der Bodenseesender war eine Sendeanlage des Südwestrundfunks (früher des Südwestfunks) für Mittelwelle und bis 2004 auch für Kurzwelle beim Meßkircher Stadtteil Rohrdorf. Der Sender wurde am 8.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Bodenseesender.jpg/500px-Bodenseesender.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q889723",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-donebach",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Donebach",
    "englishName": "Sender Donebach",
    "localizedNames": {
      "en": "Sender Donebach",
      "de": "Sender Donebach"
    },
    "locality": "Donebach, Mörschenhardt",
    "lat": 49.562806,
    "lng": 9.178806,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Donebach",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 363,
      "elevationMeters": 510,
      "structureType": "Anlage",
      "owner": "Media Broadcast",
      "yearBuilt": 1982,
      "yearDecommissioned": 2018,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Donebach war ein Langwellensender in Donebach und Mörschenhardt, beide Ortsteile von Mudau im Neckar-Odenwald-Kreis. Er wurde von der Deutschen Bundespost erbaut und befand sich zuletzt im Besitz der Media…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Sender_Donebach_13012015_2-ks01.jpg/500px-Sender_Donebach_13012015_2-ks01.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q523303",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-dossenheim",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Dossenheim",
    "englishName": "Sender Dossenheim",
    "localizedNames": {
      "de": "Sender Dossenheim"
    },
    "locality": "Dossenheim",
    "lat": 49.441358,
    "lng": 8.672033,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Dossenheim",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 108,
      "structureType": "Stahl (Mast)",
      "yearDecommissioned": 2004,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Dossenheim war ein Mittelwellensender des Südwestrundfunks (ehemals des Süddeutschen Rundfunks) für Hörfunk. Er befand sich am Stadtrand von Dossenheim in der Rheinebene unmittelbar an der Grenze zur Stadt…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/SWR_Dossenheim_Mast_mit_Haus_2001.jpg/500px-SWR_Dossenheim_Mast_mit_Haus_2001.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1567707",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-heidelberg-wieblingen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Heidelberg-Wieblingen",
    "englishName": "Heidelberg AFN Radio Mast",
    "localizedNames": {
      "en": "Heidelberg AFN Radio Mast",
      "de": "Sender Heidelberg-Wieblingen"
    },
    "locality": "Heidelberg",
    "lat": 49.432797,
    "lng": 8.645019,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Heidelberg-Wieblingen",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 65,
      "elevationMeters": 108,
      "structureType": "Stahl (Mast)",
      "yearBuilt": 1968,
      "yearOperational": 1968,
      "yearDecommissioned": 2014,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Heidelberg-Wieblingen war ein Sender für Mittelwelle und Ultrakurzwelle. Er befand sich am Rand des Heidelberger Stadtteils Wieblingen in der Nähe der Bundesautobahn 5 und etwa fünf Kilometer nordwestlich…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/AFN_Heidelberg_07092012_1.JPG/500px-AFN_Heidelberg_07092012_1.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1746424",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-heubach",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Heubach",
    "englishName": "Heubach Telecommunication Tower",
    "localizedNames": {
      "en": "Heubach Telecommunication Tower",
      "de": "Sender Heubach"
    },
    "locality": "Heubach",
    "lat": 48.78582,
    "lng": 9.95405,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Heubach",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Heubach 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 142.8,
      "elevationMeters": 721,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1964,
      "yearOperational": 1966,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Heubach ist ein 142 Meter hoher Fernmeldeturm der Deutschen Telekom AG auf dem Glasenberg bei Heubach in Baden-Württemberg. Er dient neben dem Richtfunk, dem Mobilfunk und dem BOS-Funk der Verbreitung von…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Fernmeldeturm_Heubach16102016_2.JPG/500px-Fernmeldeturm_Heubach16102016_2.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q118460",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-hirschlanden",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Hirschlanden",
    "englishName": "Hirschlanden transmitter",
    "localizedNames": {
      "en": "Hirschlanden transmitter",
      "de": "Sender Hirschlanden"
    },
    "locality": "Hirschlanden, (Ditzingen)",
    "lat": 48.828681,
    "lng": 9.036439,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hirschlanden",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 40,
      "elevationMeters": 361,
      "structureType": "Stahl (Mast)",
      "yearBuilt": 1963,
      "yearOperational": 1963,
      "yearDecommissioned": 2014,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Hirschlanden war ein Mittelwellensender für Hörfunk. Er befand sich etwa zwei Kilometer südlich des Ditzinger Ortsteils Hirschlanden (Baden-Württemberg).",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Sendemast_Hirschlanden_20092011_1.JPG/500px-Sendemast_Hirschlanden_20092011_1.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1349051",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-hochrhein",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Hochrhein",
    "englishName": "Hochrheinsender",
    "localizedNames": {
      "en": "Hochrheinsender",
      "de": "Sender Hochrhein"
    },
    "locality": "Rickenbach",
    "lat": 47.603422,
    "lng": 7.948836,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hochrhein",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Rickenbach 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 184,
      "elevationMeters": 804,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1966,
      "yearOperational": 1966,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Hochrheinsender20062016_2.JPG/500px-Hochrheinsender20062016_2.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270281",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-donaueschingen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Donaueschingen",
    "englishName": "Sender Donaueschingen",
    "localizedNames": {
      "en": "Sender Donaueschingen",
      "de": "Sender Donaueschingen"
    },
    "locality": "Fürstenberg",
    "lat": 47.888128,
    "lng": 8.576731,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Donaueschingen",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Donaueschingen 5"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 125.5,
      "antennaHeightMeters": 50,
      "elevationMeters": 917,
      "antennaType": "DVB-T 2007, DAB+ 11/2015",
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1975,
      "yearOperational": 1976,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Donaueschingen (auch als Funkübertragungsstelle Donaueschingen 5 bezeichnet) ist ein 125,5 m hoher Sendeturm der Deutschen Telekom AG bei Hüfingen in Baden-Württemberg, 917 m über dem Meeresspiegel…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Sender_Donaueschingen.png/500px-Sender_Donaueschingen.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270196",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-reisenbach",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Fernmeldeturm Reisenbach",
    "englishName": "Reisenbach Telecommunication Tower",
    "localizedNames": {
      "en": "Reisenbach Telecommunication Tower",
      "de": "Fernmeldeturm Reisenbach"
    },
    "locality": "Mudau-Reisenbach",
    "lat": 49.506749,
    "lng": 9.115163,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Reisenbach",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "FuÜSt Mudau 1",
        "Funkübertragungsstelle Mudau 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 153.3,
      "elevationMeters": 581,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1972,
      "yearOperational": 1972,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Reisenbach ist ein 153,30 Meter hoher Sendeturm der Deutschen Telekom bei Reisenbach im Neckar-Odenwald-Kreis. Der Turm war ursprünglich 173 Meter hoch, durch Demontage eines Zylinderaufsatzes kam…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Fernmeldeturm_Reisenbach.jpg/500px-Fernmeldeturm_Reisenbach.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1243984",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-obereisesheim",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Obereisesheim",
    "englishName": "Obereisesheim transmitter",
    "localizedNames": {
      "en": "Obereisesheim transmitter",
      "de": "Sender Obereisesheim"
    },
    "locality": "Obereisesheim (Neckarsulm)",
    "lat": 49.190867,
    "lng": 9.196794,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Obereisesheim",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 70,
      "elevationMeters": 190,
      "structureType": "Stahl (Mast)",
      "owner": "Süddeutscher Rundfunk",
      "yearBuilt": 1952,
      "yearOperational": 1952,
      "yearDecommissioned": 2011,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Obereisesheim war ein digitaler Mittelwellensender des Südwestrundfunks (ehemals Süddeutscher Rundfunk) für Hörfunk im digitalen DRM-Modus. Er wurde im Jahr 1952 errichtet und am 1.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Sendemast_Obereisesheim_27062011_1.JPG/500px-Sendemast_Obereisesheim_27062011_1.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2009414",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-ravensburg-hochsten",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Ravensburg (Höchsten)",
    "englishName": "Sender Ravensburg",
    "localizedNames": {
      "en": "Sender Ravensburg",
      "de": "Sender Ravensburg"
    },
    "address": "Glashütten 7, 88636 Illmensee",
    "locality": "Glashütten (Illmensee)",
    "lat": 47.821792,
    "lng": 9.399267,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Ravensburg_(H%C3%B6chsten)",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Deggenhausertal 4"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 172.6,
      "elevationMeters": 825,
      "antennaType": "DVB-T 11/2007, DAB+ 11/2015",
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1969,
      "yearOperational": 1969,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Ravensburg auf dem Höchsten bei Glashütten (Gemarkung Illmensee) ist ein 172 m hoher, abgespannter Stahlrohrmast der Deutschen Telekom AG, der bis zum 27. November 2007 als Grundnetzsender…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Sender_Ravensburg.png/500px-Sender_Ravensburg.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1479629",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-ravensburg-wilhelmskirch",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Ravensburg (Wilhelmskirch)",
    "englishName": "Ravensburg-Horgenzell mediumwave transmitter",
    "localizedNames": {
      "en": "Ravensburg-Horgenzell mediumwave transmitter",
      "de": "Sender Ravensburg-Horgenzell"
    },
    "locality": "Horgenzell",
    "lat": 47.7856,
    "lng": 9.519,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Ravensburg_(Wilhelmskirch)",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 120,
      "elevationMeters": 581,
      "structureType": "Anlage",
      "owner": "Media Broadcast",
      "yearDecommissioned": 2015,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Ravensburg war ein Rundfunksender für Mittelwelle, den die Media Broadcast zur Ausstrahlung des Deutschlandfunks im Landkreis Ravensburg in Baden-Württemberg betrieb. Er befand sich einen knappen Kilometer…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Sender_Ravensburg_22092013_1.JPG/500px-Sender_Ravensburg_22092013_1.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1647840",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-ulm-jungingen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Ulm-Jungingen",
    "englishName": "Sender Ulm-Jungingen",
    "localizedNames": {
      "en": "Sender Ulm-Jungingen",
      "de": "Sender Ulm-Jungingen"
    },
    "address": "Senderweg 19, 89081 Ulm",
    "locality": "Jungingen (Ulm)",
    "lat": 48.442364,
    "lng": 9.981583,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Ulm-Jungingen",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "mediumwave-transmitter",
      "structureHeightMeters": 51,
      "elevationMeters": 592,
      "structureType": "Stahl (Mast)",
      "yearBuilt": 1952,
      "yearOperational": 1952,
      "yearDecommissioned": 2011,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Ulm-Jungingen war ein Mittelwellensender des Südwestrundfunks (ehemals des Süddeutschen Rundfunks) für Hörfunk. Er befand sich am südwestlichen Dorfrand von Jungingen, etwa sieben Kilometer nördlich der…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Sendemast_Ulm_Jungingen_19032014.JPG/500px-Sendemast_Ulm_Jungingen_19032014.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1147996",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-waldburg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Baden-Württemberg",
    "originalName": "Sender Waldburg",
    "englishName": "Sender Waldburg",
    "localizedNames": {
      "en": "Sender Waldburg",
      "de": "Sender Waldburg"
    },
    "locality": "Waldburg",
    "lat": 47.774431,
    "lng": 9.726042,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Waldburg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "radio-mast",
      "structureHeightMeters": 73,
      "elevationMeters": 752,
      "structureType": "Stahl (Mast)",
      "owner": "Südwestrundfunk",
      "yearBuilt": 2003,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Waldburg ist ein Sender für Hörfunk des Südwestrundfunks. Er steht auf dem Galgenberg, direkt an der Landesstraße 325 zwischen Schlier und Vogt, östlich des zu der Gemeinde Waldburg gehörenden Weilers…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Sender_Waldburg_I.JPG/500px-Sender_Waldburg_I.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270643",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-aholming",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Aholming",
    "englishName": "Aholming transmitter",
    "localizedNames": {
      "en": "Aholming transmitter",
      "de": "Sender Aholming"
    },
    "locality": "Aholming",
    "lat": 48.73,
    "lng": 12.931,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Aholming",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 332,
      "structureType": "Anlage",
      "owner": "Media Broadcast",
      "yearDecommissioned": 2018,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Aholming war ein 500-kW-Langwellensender der Media Broadcast GmbH für die Frequenz in der Nähe von Aholming in Niederbayern. Er strahlte von Anfang 1989 bis Ende 2014 das Programm des Deutschlandfunks aus…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Sender_Aholming.JPG/500px-Sender_Aholming.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q874788",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-brotjacklriegel",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Brotjacklriegel",
    "englishName": "Brotjacklriegel transmitter",
    "localizedNames": {
      "en": "Brotjacklriegel transmitter",
      "de": "Sender Brotjacklriegel"
    },
    "locality": "Berg Brotjacklriegel bei Zenting",
    "lat": 48.816964,
    "lng": 13.217583,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Brotjacklriegel",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 125,
      "elevationMeters": 1009,
      "antennaType": "Oktober 2006",
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Bayerischer Rundfunk",
      "yearBuilt": 1959,
      "yearOperational": 1960,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Brotjacklriegel befindet sich seit 1951 auf dem Brotjacklriegel. Es ist eine Sendeanlage für Hörfunk, die wenig später auch für die Verbreitung von TV-Programmen verwendet wurde.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Sendeturm_Brotjacklriegel.jpg/500px-Sendeturm_Brotjacklriegel.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270147",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-erching",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Erching",
    "englishName": "Erching transmitter",
    "localizedNames": {
      "en": "Erching transmitter",
      "de": "Sender Erching"
    },
    "locality": "Erching (Hallbergmoos)",
    "lat": 48.299003,
    "lng": 11.716039,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Erching",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 256,
      "elevationMeters": 465,
      "structureType": "Stahl (Mast)",
      "yearBuilt": 1952,
      "yearOperational": 1953,
      "yearDecommissioned": 1989,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Erching war ein Langwellensender, der zwischen 1952 und 1953 in der Nähe des Hallbergmooser Ortsteils Erching errichtet wurde. Er nutzte als Sendeantenne einen 256 Meter hohen, gegen Erde isolierten…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Long-Wave_Transmitter%2C_Erching_copy.pdf/page1-500px-Long-Wave_Transmitter%2C_Erching_copy.pdf.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q651432",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-gunzburg-birket",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Günzburg (Birket)",
    "englishName": "Sender Günzburg",
    "localizedNames": {
      "en": "Sender Günzburg",
      "de": "Sender Günzburg (Birket)"
    },
    "locality": "Günzburg",
    "lat": 48.443636,
    "lng": 10.305358,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_G%C3%BCnzburg_(Birket)",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "radio-mast",
      "elevationMeters": 500,
      "structureType": "Beton (Mast)",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Günzburg (Birket) war ein Füllsender für Hörfunk. Er befand sich im Gewann Birket am Waldrand südöstlich und etwa drei Kilometer von der Günzburger Innenstadt entfernt.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Sender_Guenzburg_%28Birket%29_VII.JPG/500px-Sender_Guenzburg_%28Birket%29_VII.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270241",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-welden",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Welden",
    "englishName": "Sender Welden",
    "localizedNames": {
      "en": "Sender Welden",
      "de": "Sender Welden"
    },
    "locality": "Heretsried",
    "lat": 48.447917,
    "lng": 10.718331,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Welden",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Welden 3"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 158.5,
      "antennaHeightMeters": 75,
      "elevationMeters": 577,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1983,
      "yearOperational": 1983,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Welden ist ein 158,5 m hoher Sendeturm der Deutsche Telekom AG, rund 15 km nordwestlich von Augsburg in Bayern gelegen. Er befindet sich auf dem Buchberg zwischen den Gemeinden Bonstetten und Heretsried in…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Sender_Welden.jpg/500px-Sender_Welden.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270658",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-hesselberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Hesselberg",
    "englishName": "Sender Hesselberg",
    "localizedNames": {
      "en": "Sender Hesselberg",
      "de": "Sender Hesselberg"
    },
    "locality": "Hesselberg bei Gerolfingen",
    "lat": 49.068225,
    "lng": 10.525694,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hesselberg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Wittelshofen 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 98,
      "antennaHeightMeters": 35,
      "elevationMeters": 674,
      "antennaType": "1993",
      "structureType": "Stahl (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1960,
      "yearOperational": 1966,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Hesselberg (auch als Funkübertragungsstelle Wittelshofen 1) ist ein Sendeturm für UKW, digitales Fernsehen, Mobilfunk und Richtfunk auf dem Hesselberg in der Nähe von Wassertrüdingen. Betreiber der Anlage…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Sender_Hesselberg.jpg/500px-Sender_Hesselberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1312333",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-hof-hohensaas",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Hof (Hohensaas)",
    "englishName": "Sender Hof (Hohensaas)",
    "localizedNames": {
      "en": "Sender Hof (Hohensaas)",
      "de": "Sender Hof (Hohensaas)"
    },
    "locality": "Hof (Saale)",
    "lat": 50.31311,
    "lng": 11.87555,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hof_(Hohensaas)",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 74,
      "elevationMeters": 567,
      "structureType": "Stahl (Mast)",
      "owner": "Bayerischer Rundfunk",
      "yearBuilt": 1999,
      "yearDecommissioned": 2016,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Hof (Hohensaas) war ein 1978 errichteter und 2018 gesprengter Mittelwellensender des Bayerischen Rundfunks für Hörfunk.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Mittelwellensender_Hof_%28Hohensaas%29.jpg/500px-Mittelwellensender_Hof_%28Hohensaas%29.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270285",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-rias-sender-hof",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "RIAS-Sender Hof",
    "englishName": "RIAS-Sender Hof",
    "localizedNames": {
      "en": "RIAS-Sender Hof",
      "de": "RIAS-Sender Hof"
    },
    "locality": "Hof (Saale)",
    "lat": 50.319251,
    "lng": 11.897351,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/RIAS-Sender_Hof",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 532,
      "antennaType": "1952",
      "structureType": "Anlage",
      "yearDecommissioned": 1993,
      "operatingStatus": "historical",
      "facilityDescription": "Der RIAS-Sender Hof war neben dem Sender Britz die zweitwichtigste Sendestelle des einstigen Berliner Rundfunksenders RIAS 1.",
      "wikidataId": "Q1501223",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-holzkirchen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Holzkirchen",
    "englishName": "Sender Holzkirchen",
    "localizedNames": {
      "de": "Sender Holzkirchen"
    },
    "locality": "Holzkirchen",
    "lat": 47.868,
    "lng": 11.728,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Holzkirchen",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 683,
      "structureType": "Anlage",
      "yearDecommissioned": 2004,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Holzkirchen war eine Rundfunksendeanlage des International Broadcasting Bureau (unter anderem Betreiber von Radio Free Europe), welche 1950 auf einem ehemaligen Militärflugplatz bei Holzkirchen errichtet…",
      "wikidataId": "Q2270302",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-nurnberg-kleinreuth",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Nürnberg-Kleinreuth",
    "englishName": "Nuremberg-Kleinreuth radio transmitter",
    "localizedNames": {
      "en": "Nuremberg-Kleinreuth radio transmitter",
      "de": "Sender Nürnberg-Kleinreuth"
    },
    "locality": "Nürnberg",
    "lat": 49.443806,
    "lng": 11.0085,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_N%C3%BCrnberg-Kleinreuth",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 100,
      "elevationMeters": 395,
      "structureType": "Holz/Stahl (Turm)",
      "yearBuilt": 1950,
      "yearOperational": 1950,
      "yearDecommissioned": 1969,
      "operatingStatus": "historical",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/1/1b/Sendeturm_Ismaning.gif?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "wikidataId": "Q877582",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-pfaffenhofen-ilm",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Pfaffenhofen (Ilm)",
    "englishName": "Sender Pfaffenhofen (Ilm)",
    "localizedNames": {
      "de": "Sender Pfaffenhofen"
    },
    "locality": "Pfaffenhofen an der Ilm",
    "lat": 48.543214,
    "lng": 11.431336,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Pfaffenhofen_(Ilm)",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 161.9,
      "elevationMeters": 532,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "In einem bewaldeten Gebiet 500 Meter westlich des Dorfes Wolfsberg auf der Gemarkung Sulzbach, Stadt Pfaffenhofen an der Ilm betreibt die Deutsche Telekom den 160 Meter hohen Sender Pfaffenhofen zur Abstrahlung von…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Sender_Pfaffenhofen.jpg/500px-Sender_Pfaffenhofen.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1713967",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-pfarrkirchen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Pfarrkirchen",
    "englishName": "Sender Pfarrkirchen",
    "localizedNames": {
      "en": "Sender Pfarrkirchen",
      "de": "Sender Pfarrkirchen"
    },
    "locality": "Postmünster",
    "lat": 48.405269,
    "lng": 12.885989,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Pfarrkirchen",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 164,
      "elevationMeters": 468,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1968,
      "yearOperational": 1968,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Pfarrkirchen ist ein Rundfunksender der Deutschen Telekom AG in Postmünster bei Pfarrkirchen in Bayern und dient für Radio, Mobilfunk und Richtfunk. Der Sender verwendet als Antennenträger einen 1968…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Sender_Pfarrkirchen_2.jpg/500px-Sender_Pfarrkirchen_2.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270508",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-regensburg-ziegetsberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Regensburg-Ziegetsberg",
    "englishName": "Fernmeldeturm Regensburg-Ziegetsberg",
    "localizedNames": {
      "en": "Fernmeldeturm Regensburg-Ziegetsberg",
      "de": "Sender Regensburg-Ziegetsberg"
    },
    "locality": "Regensburg",
    "lat": 48.993342,
    "lng": 12.075361,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Regensburg-Ziegetsberg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 140,
      "elevationMeters": 441,
      "antennaType": "Dezember 2007",
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1974,
      "yearOperational": 1976,
      "operatingStatus": "active",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/9/97/Fernmeldeturm_Regensburg-Ziegetsberg01.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "wikidataId": "Q2270535",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-schwabach",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Schwabach",
    "englishName": "Sender Schwabach",
    "localizedNames": {
      "en": "Sender Schwabach",
      "de": "Sender Schwabach"
    },
    "locality": "Kammerstein",
    "lat": 49.28369,
    "lng": 10.98687,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Schwabach",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Schwabach 5"
      ],
      "facilityType": "radio-mast",
      "structureHeightMeters": 200.2,
      "elevationMeters": 457,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1963,
      "yearOperational": 1963,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Schwabach, auch Sender Heidenberg genannt, ist eine Sendeeinrichtung der Deutschen Telekom AG zur Verbreitung von UKW-Hörfunkprogrammen, Mobilfunk und Richtfunk auf dem Heidenberg, einem ca. 462 Meter…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Sender_Schwabach_5.jpg/500px-Sender_Schwabach_5.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270584",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-thurnau",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Sender Thurnau",
    "englishName": "Sender Thurnau",
    "localizedNames": {
      "en": "Sender Thurnau",
      "de": "Sender Thurnau"
    },
    "locality": "Tannfeld",
    "lat": 49.987455,
    "lng": 11.3767,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Thurnau",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 240,
      "elevationMeters": 522,
      "structureType": "Stahl (Mast)",
      "owner": "Media Broadcast",
      "yearBuilt": 1979,
      "yearOperational": 1980,
      "yearDecommissioned": 2018,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Thurnau war ein 200-kW-Mittelwellensender der Deutschen Bundespost für die Frequenz bei Tannfeld in der Nähe von Thurnau in Oberfranken, Mitte der 1990er Jahre auf 100 kW reduziert, danach betrieben von…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Sender_Thurnau.JPG/500px-Sender_Thurnau.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q15847238",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-kurzwellensendeanlage-wertachtal",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bayern",
    "originalName": "Kurzwellensendeanlage Wertachtal",
    "englishName": "Wertachtal transmitter site",
    "localizedNames": {
      "en": "Wertachtal transmitter site",
      "de": "Kurzwellensendeanlage Wertachtal"
    },
    "locality": "Amberg in Schwaben",
    "lat": 48.086916,
    "lng": 10.69504,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Kurzwellensendeanlage_Wertachtal",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 593,
      "structureType": "Anlage",
      "owner": "Media Broadcast",
      "yearBuilt": 1972,
      "yearDecommissioned": 2014,
      "operatingStatus": "historical",
      "facilityDescription": "Die Kurzwellensendeanlage Wertachtal war von 1972 bis 2013 ein großes Sendezentrum für Kurzwelle, das von Media Broadcast (früher von der Deutschen Bundespost) betrieben wurde.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/KW_Wertachtal_3.jpg/500px-KW_Wertachtal_3.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1794496",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-richtfunkanlage-berlin-frohnau",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Berlin",
    "originalName": "Richtfunkanlage Berlin-Frohnau",
    "englishName": "Richtfunkstelle Berlin-Frohnau",
    "localizedNames": {
      "en": "Richtfunkstelle Berlin-Frohnau",
      "de": "Richtfunkanlage Berlin-Frohnau"
    },
    "locality": "Berlin-Frohnau",
    "lat": 52.65295,
    "lng": 13.29595,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Richtfunkanlage_Berlin-Frohnau",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Berlin 25"
      ],
      "facilityType": "historical-transmitter",
      "structureType": "Anlage",
      "owner": "Deutsche Funkturm",
      "yearDecommissioned": 2009,
      "operatingStatus": "historical",
      "facilityDescription": "Die Richtfunkanlage Berlin-Frohnau (intern Funkübertragungsstelle Berlin 25) im Norden Berlins im Ortsteil Frohnau wurde in den 1970er Jahren von der Landespostdirektion Berlin gebaut, um zusätzliche…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Turm_frohnau.JPG/500px-Turm_frohnau.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2151336",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-olympiastadion",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Berlin",
    "originalName": "Sender Olympiastadion",
    "englishName": "Radio mast Berlin-Olympiastadium",
    "localizedNames": {
      "en": "Radio mast Berlin-Olympiastadium",
      "de": "Sender Olympiastadion"
    },
    "locality": "Berlin-Westend",
    "lat": 52.516939,
    "lng": 13.241167,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Olympiastadion",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 180.7,
      "elevationMeters": 63,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Bundespost",
      "yearBuilt": 1951,
      "yearOperational": 1951,
      "yearDecommissioned": 2005,
      "operatingStatus": "historical",
      "wikidataId": "Q1394685",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-berliner-funkturm",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Berlin",
    "originalName": "Berliner Funkturm",
    "englishName": "Funkturm Berlin",
    "localizedNames": {
      "en": "Funkturm Berlin",
      "ja": "ベルリン電波塔",
      "zhCN": "柏林无线电塔",
      "zhTW": "柏林無線電塔",
      "de": "Berliner Funkturm"
    },
    "locality": "Messegelände in Berlin-Westend",
    "lat": 52.505007,
    "lng": 13.278086,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Berliner_Funkturm",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 146.8,
      "antennaHeightMeters": 48.1,
      "elevationMeters": 55,
      "antennaType": "1989",
      "structureType": "Stahl (Turm)",
      "operator": "Capital Catering",
      "owner": "Land Berlin",
      "yearBuilt": 1924,
      "yearOperational": 1926,
      "operatingStatus": "active",
      "facilityDescription": "Der Berliner Funkturm (umgangssprachlich als Langer Lulatsch bekannt) ist ein 146,7 Meter hoher Stahlfachwerkturm auf dem Messegelände im Berliner Ortsteil Westend und eines der Wahrzeichen der Stadt. Der vom…",
      "officialWebsite": "http://www.funkturm-messeberlin.de/en/",
      "wikidataId": "Q699724",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-berlin-britz",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Berlin",
    "originalName": "Sender Berlin-Britz",
    "englishName": "Berlin-Britz transmitter",
    "localizedNames": {
      "en": "Berlin-Britz transmitter",
      "de": "Sender Berlin-Britz"
    },
    "locality": "Berlin-Britz",
    "lat": 52.4482,
    "lng": 13.431,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Berlin-Britz",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 43,
      "structureType": "Anlage",
      "owner": "Deutschlandradio",
      "yearBuilt": 1946,
      "yearDecommissioned": 2012,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Berlin-Britz war die wichtigste Sendeeinrichtung des einstigen RIAS. Er wurde 1946 auf dem Areal einer ehemaligen Baumschule gegründet. Der letzte verbliebene 160 Meter hohe Sendemast wurde am 18.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Berlin-Britz_Sendeanlage.jpg/500px-Berlin-Britz_Sendeanlage.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1307362",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-rundfunksendestelle-zehlendorf-sender-zehl",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Brandenburg",
    "originalName": "Rundfunksendestelle Zehlendorf, Sender Zehlendorf",
    "englishName": "Sender Zehlendorf",
    "localizedNames": {
      "en": "Sender Zehlendorf",
      "de": "Sender Zehlendorf"
    },
    "locality": "Zehlendorf (Oranienburg)",
    "lat": 52.794918,
    "lng": 13.385942,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Rundfunksendestelle_Zehlendorf",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 46,
      "structureType": "Anlage",
      "owner": "Deutsche Reichspost (Bauherr), Dt. Post, Telekom Deutschland, zuletzt Media Broadcast",
      "yearDecommissioned": 2017,
      "operatingStatus": "historical",
      "facilityDescription": "Die Rundfunksendestelle Zehlendorf (kurz auch Sender Zehlendorf) war eine Hörfunkeinrichtung in Zehlendorf, einem Ortsteil von Oranienburg, der sich in knapp 35 km Luftlinien-Entfernung nördlich von Berlin befand.…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Sendetuerme-zehlendorf.jpg/500px-Sendetuerme-zehlendorf.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270707",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-konigs-wusterhausen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Brandenburg",
    "originalName": "Sender Königs Wusterhausen",
    "englishName": "Königs Wusterhausen radio transmitter",
    "localizedNames": {
      "en": "Königs Wusterhausen radio transmitter",
      "zhCN": "Königs Wusterhausen长波发射台",
      "zhTW": "Königs Wusterhausen長波發射臺",
      "de": "Sender Königs Wusterhausen"
    },
    "locality": "Königs Wusterhausen",
    "lat": 52.3052,
    "lng": 13.617,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_K%C3%B6nigs_Wusterhausen",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen",
      "https://de.wikipedia.org/wiki/Sendermuseum_K%C3%B6nigs_Wusterhausen"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "elevationMeters": 68,
      "antennaType": "2009",
      "structureType": "Anlage",
      "owner": "Stadt Königs Wusterhausen",
      "operatingStatus": "inactive",
      "facilityDescription": "Der Sender Königs Wusterhausen auf dem Funkerberg im Norden Königs Wusterhausens in Brandenburg war eine der ersten Sendeeinrichtungen in Deutschland. Der Sendebetrieb begann 1915 und dauerte bis Sommer 1995.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Sendemast_Koenigswusterhausen.jpg/500px-Sendemast_Koenigswusterhausen.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q824355",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-gro-funkstelle-nauen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Brandenburg",
    "originalName": "Großfunkstelle Nauen",
    "englishName": "Nauen Transmitter Station",
    "localizedNames": {
      "en": "Nauen Transmitter Station",
      "ja": "ナウエン送信局",
      "de": "Großfunkstelle Nauen"
    },
    "locality": "Nauen",
    "lat": 52.647721,
    "lng": 12.909772,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Gro%C3%9Ffunkstelle_Nauen",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "elevationMeters": 29,
      "structureType": "Beton/Eisen/Holz/Metall/Stahl/Aluminium/Stahlbeton/Stein/Sandstein (Anlage)",
      "owner": "Media Broadcast",
      "yearBuilt": 1906,
      "operatingStatus": "active",
      "facilityDescription": "Die Großfunkstelle Nauen ist die älteste noch bestehende Sendeanlage der Welt. Sie wurde am 1.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Antenne_Nauen.jpg/500px-Antenne_Nauen.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1355683",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-golm",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Brandenburg",
    "originalName": "Sender Golm",
    "englishName": "Golm transmitter",
    "localizedNames": {
      "en": "Golm transmitter",
      "de": "Sender Golm"
    },
    "locality": "Golm (Potsdam)",
    "lat": 52.401389,
    "lng": 12.975556,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Golm",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 28,
      "structureType": "Anlage",
      "yearDecommissioned": 1994,
      "operatingStatus": "historical",
      "wikidataId": "Q2270232",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-deutschlandsender-iii",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Brandenburg",
    "originalName": "Deutschlandsender III",
    "englishName": "Deutschlandsender Herzberg/Elster",
    "localizedNames": {
      "en": "Deutschlandsender Herzberg/Elster",
      "de": "Deutschlandsender III"
    },
    "locality": "Herzberg (Elster)",
    "lat": 51.716539,
    "lng": 13.264314,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Deutschlandsender_III",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 337,
      "antennaHeightMeters": 333,
      "elevationMeters": 80,
      "structureType": "Stahl (Mast)",
      "yearBuilt": 1939,
      "yearOperational": 1939,
      "yearDecommissioned": 1945,
      "operatingStatus": "historical",
      "facilityDescription": "Der Deutschlandsender III war ein 1939 in Herzberg (Elster) in Betrieb genommener Langwellenrundfunksender, der auf der Frequenz von das Programm des Deutschlandsenders verbreitete. Er gehörte seinerzeit mit einer…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/DeutschlandsenderIII.jpg/500px-DeutschlandsenderIII.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1206367",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-bremen-oberneuland",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bremen",
    "originalName": "Sender Bremen-Oberneuland",
    "englishName": "Mediumwave transmitter Bremen",
    "localizedNames": {
      "en": "Mediumwave transmitter Bremen",
      "de": "Sender Bremen-Oberneuland"
    },
    "locality": "Bremen-Oberneuland",
    "lat": 53.108689,
    "lng": 8.936019,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Bremen-Oberneuland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 45,
      "elevationMeters": 0,
      "structureType": "Stahl (Mast)",
      "owner": "Radio Bremen",
      "yearBuilt": 1998,
      "yearOperational": 1998,
      "yearDecommissioned": 2010,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Bremen-Oberneuland war eine 1998 von Radio Bremen für die Verbreitung seines ersten Programms errichtete Sendeanlage, welche die bis dato verwendete (abgebaute) Anlage auf dem Leher Feld mit ihren drei…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Mittelwellensender_Bremen-Oberneuland_2.jpg/500px-Mittelwellensender_Bremen-Oberneuland_2.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270152",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-schiffdorf",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bremen",
    "originalName": "Fernmeldeturm Schiffdorf",
    "englishName": "Schiffdorf television tower",
    "localizedNames": {
      "en": "Schiffdorf television tower",
      "de": "Fernmeldeturm Schiffdorf"
    },
    "locality": "Schiffdorf",
    "lat": 53.521769,
    "lng": 8.649169,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Schiffdorf",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Schiffdorf 2"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 163,
      "elevationMeters": 7,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Schiffdorf im Landkreis Cuxhaven in Niedersachsen in der Nähe von Bremerhaven ist ein in Stahlbetonbauweise ausgeführter, für die Öffentlichkeit nicht zugänglicher Fernmeldeturm…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Fernsehturm_Schiffdorf.jpg/500px-Fernsehturm_Schiffdorf.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1293685",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-leher-feld",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Bremen",
    "originalName": "Sender Leher Feld",
    "englishName": "Leher Feld transmitter",
    "localizedNames": {
      "en": "Leher Feld transmitter",
      "de": "Sender Leher Feld"
    },
    "locality": "Horn-Lehe (Bremen)",
    "lat": 53.106944,
    "lng": 8.877778,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Leher_Feld",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 0,
      "structureType": "Anlage",
      "yearDecommissioned": 1999,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Leher Feld diente von 1951 bis 1999 der Abstrahlung der Radio- und Fernsehprogramme des Senders Radio Bremen.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/HLWest1984.jpg/500px-HLWest1984.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1670864",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-habichtswald",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hessen",
    "originalName": "Fernmeldeturm Habichtswald",
    "englishName": "Fernmeldeturm Habichtswald",
    "localizedNames": {
      "en": "Fernmeldeturm Habichtswald",
      "de": "Fernmeldeturm Habichtswald"
    },
    "locality": "im Habichtswald auf dem Essigberg",
    "lat": 51.314064,
    "lng": 9.345886,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Habichtswald",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 186,
      "elevationMeters": 594,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1972,
      "yearOperational": 1976,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Habichtswald ist ein Fernmeldeturm (FMT) auf dem im Hohen Habichtswald gelegenen Essigberg im nordhessischen Landkreis Kassel und mit 186 m Höhe nach dem Fernmeldeturm Koblenz der zweithöchste…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Fernsehturm_Essigberg_-_Habichtswald_-_52556114321.jpg/500px-Fernsehturm_Essigberg_-_Habichtswald_-_52556114321.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407051",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernsehturm-angelburg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hessen",
    "originalName": "Fernsehturm Angelburg",
    "englishName": "Fernsehturm Angelburg",
    "localizedNames": {
      "en": "Fernsehturm Angelburg",
      "de": "Fernsehturm Angelburg"
    },
    "locality": "Berg Angelburg bei Hirzenhain",
    "lat": 50.788039,
    "lng": 8.428689,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernsehturm_Angelburg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Eschenburg 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 171,
      "antennaHeightMeters": 48,
      "elevationMeters": 609,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1968,
      "yearOperational": 1968,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernsehturm Angelburg (Funkübertragungsstelle Eschenburg 1) ist ein 171 m hoher Fernmeldeturm im Schelder Wald in Hessen. Er befindet sich etwa 1 km östlich von Hirzenhain-Bahnhof (Ortsteil von Eschenburg) auf…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Fernsehturm_Angelburg_von_NW.jpg/500px-Fernsehturm_Angelburg_von_NW.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407255",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-weiskirchen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hessen",
    "originalName": "Sender Weiskirchen",
    "englishName": "Weiskirchen transmitter",
    "localizedNames": {
      "en": "Weiskirchen transmitter",
      "de": "Sender Weiskirchen"
    },
    "locality": "Weiskirchen (Rodgau)",
    "lat": 50.056,
    "lng": 8.864,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Weiskirchen",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 120,
      "structureType": "Anlage",
      "operator": "Hessischer Rundfunk",
      "yearBuilt": 1967,
      "yearDecommissioned": 2012,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Weiskirchen des Hessischen Rundfunks stand im nordwestlichen Gemarkungsgebiet der hessischen Stadt Rodgau nahe der Autobahn 3. Aus Kostengründen hat der Hessische Rundfunk Ausstrahlungen auf Mittelwelle ab 1.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Mittelwellensender_HR_Weiskirchen_01.JPG/500px-Mittelwellensender_HR_Weiskirchen_01.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270668",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sendeanlagen-in-mainflingen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hessen",
    "originalName": "Sendeanlagen in Mainflingen",
    "englishName": "Mainflingen transmitters",
    "localizedNames": {
      "en": "Mainflingen transmitters",
      "de": "Sendeanlagen in Mainflingen"
    },
    "locality": "Mainhausen",
    "lat": 50.015556,
    "lng": 9.010833,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sendeanlagen_in_Mainflingen",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "longwave-transmitter",
      "elevationMeters": 113,
      "structureType": "Anlage",
      "owner": "Media Broadcast",
      "operatingStatus": "historical",
      "facilityDescription": "Nahe dem hessischen Ort Mainflingen in der Gemeinde Mainhausen (Landkreis Offenbach) gibt es zwei große Sendeanlagen für Lang- und Mittelwelle. Sie dienen dem zivilen Langwellenfunk und hier insbesondere der…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/2016-Mainflingen-DCF-1_1.jpg/500px-2016-Mainflingen-DCF-1_1.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1515987",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-dunsberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hessen",
    "originalName": "Fernmeldeturm Dünsberg",
    "englishName": "Fernmeldeturm Dünsberg",
    "localizedNames": {
      "en": "Fernmeldeturm Dünsberg",
      "de": "Fernmeldeturm Dünsberg"
    },
    "locality": "Biebertal",
    "lat": 50.650786,
    "lng": 8.580333,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_D%C3%BCnsberg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 108,
      "elevationMeters": 500,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1974,
      "yearOperational": 1978,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Dünsberg ist ein 108 Meter hoher Fernmeldeturm FMT 1/73 aus Stahlbeton (Typenturm) auf dem Dünsberg in Hessen. Er wurde zwischen 1974 und 1978 von der damaligen Deutschen Bundespost errichtet und…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Fernmeldeturm_D%C3%BCnsberg.JPG/500px-Fernmeldeturm_D%C3%BCnsberg.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407040",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-hoherodskopf",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Hessen",
    "originalName": "Fernmeldeturm Hoherodskopf",
    "englishName": "Fernmeldeturm Hoherodskopf",
    "localizedNames": {
      "en": "Fernmeldeturm Hoherodskopf",
      "de": "Fernmeldeturm Hoherodskopf"
    },
    "locality": "Berg Hoherodskopf bei Breungeshain (Schotten)",
    "lat": 50.510961,
    "lng": 9.226608,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Hoherodskopf",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Schotten 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 144,
      "elevationMeters": 763,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1976,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Hoherodskopf (auch als Funkübertragungsstelle Schotten 1 bezeichnet) ist ein 144 Meter hoher Fernmeldeturm in Stahlbetonbauweise auf dem Hoherodskopf bei Schotten, der zweithöchsten Erhebung im…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Sender_Hoherodskopf.jpg/500px-Sender_Hoherodskopf.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270300",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-wobbelin",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Mecklenburg-Vorpommern",
    "originalName": "Sender Wöbbelin",
    "englishName": "Funkamt Wöbbelin",
    "localizedNames": {
      "en": "Funkamt Wöbbelin",
      "de": "Sender Wöbbelin"
    },
    "locality": "Wöbbelin",
    "lat": 53.395,
    "lng": 11.5167,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_W%C3%B6bbelin",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 36,
      "structureType": "Anlage",
      "yearDecommissioned": 2005,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Wöbbelin war eine Sendeanlage (kurz Sender) für Mittelwellenrundfunk in Wöbbelin südlich von Schwerin. Sie befand sich in östlicher Ortsrandlage an der nach Neustadt-Glewe führenden Landesstraße 71.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Woebbelin_ex_Funkamt.jpg/500px-Woebbelin_ex_Funkamt.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1739117",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-putbus",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Mecklenburg-Vorpommern",
    "originalName": "Sender Putbus",
    "englishName": "Sender Putbus",
    "localizedNames": {
      "de": "Sender Putbus"
    },
    "locality": "Putbus",
    "lat": 54.36,
    "lng": 13.487222,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Putbus",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 51,
      "elevationMeters": 27,
      "structureType": "Stahl (Mast)",
      "owner": "Media Broadcast",
      "yearBuilt": 1960,
      "yearOperational": 1960,
      "yearDecommissioned": 2012,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Putbus war ein Mittelwellensender, zuletzt betrieben von der Media Broadcast, östlich der Stadt Putbus, auf der Insel Rügen in Mecklenburg-Vorpommern. Bei dem Sendemasten handelte es sich um einen 51 Meter…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Mittelwellenantenne_Putbus_2003-08-07.jpg/500px-Mittelwellenantenne_Putbus_2003-08-07.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q17354085",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernsehturm-schlemmin",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Mecklenburg-Vorpommern",
    "originalName": "Fernsehturm Schlemmin",
    "englishName": "Schlemmin TV Tower",
    "localizedNames": {
      "en": "Schlemmin TV Tower",
      "de": "Fernsehturm Schlemmin"
    },
    "locality": "Schlemmin",
    "lat": 53.858197,
    "lng": 11.837625,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernsehturm_Schlemmin",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "television-broadcast-tower",
      "structureHeightMeters": 94,
      "elevationMeters": 118,
      "antennaType": "1992",
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1965,
      "yearOperational": 1967,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernsehturm Schlemmin ist ein 94 Meter hoher Sendeturm der Deutschen Telekom AG südwestlich von Schlemmin, einem Ortsteil der Gemeinde Bernitt in Mecklenburg-Vorpommern.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Schlemmin_Fernsehturm_2012-05-13_029.JPG/500px-Schlemmin_Fernsehturm_2012-05-13_029.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407328",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-zussow",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Mecklenburg-Vorpommern",
    "originalName": "Sender Züssow",
    "englishName": "Sender Züssow",
    "localizedNames": {
      "de": "Sender Züssow"
    },
    "locality": "Karlsburg",
    "lat": 53.996814,
    "lng": 13.597828,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Z%C3%BCssow",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 46,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Züssow ist ein Sendemast der Deutschen Telekom in der Nähe des Ortsteils Moeckow der Gemeinde Karlsburg in Mecklenburg-Vorpommern, der zusammen mit dem Sendemast bei Garz/Rügen das zweithöchste Bauwerk in…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Karlsburg_Moeckow_Sendemast_2012.JPG/500px-Karlsburg_Moeckow_Sendemast_2012.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270710",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-behren-bokel",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Sender Behren-Bokel",
    "englishName": "Behren-Bokel Transmitter",
    "localizedNames": {
      "en": "Behren-Bokel Transmitter",
      "de": "Sender Behren-Bokel"
    },
    "locality": "Sprakensehl",
    "lat": 52.793936,
    "lng": 10.532544,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Behren-Bokel",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 323,
      "elevationMeters": 126,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1961,
      "yearOperational": 1961,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Behren-Bokel (auch als Sender Uelzen-Sprakensehl bekannt) ist ein Sendemast und das sechsthöchste deutsche Bauwerk. Der Mast befindet sich in Niedersachsen am nördlichen Ende des Landkreises Gifhorn nahe…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Behren-Bokel_Transmitter.jpg/500px-Behren-Bokel_Transmitter.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270103",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-wardbohmen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Fernmeldeturm Wardböhmen",
    "englishName": "Fernmeldeturm Wardböhmen",
    "localizedNames": {
      "de": "Funkübertragungsstelle Bergen 1"
    },
    "locality": "Bergen",
    "lat": 52.852294,
    "lng": 9.907197,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Wardb%C3%B6hmen",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Bergen 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 145,
      "antennaHeightMeters": 83,
      "elevationMeters": 102,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1985,
      "yearOperational": 1986,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Wardböhmen (intern: Funkübertragungsstelle Bergen 1) ist ein 1986 errichteter Fernmeldeturm der Deutschen Telekom im Besitz der Deutschen Funkturm GmbH für Richtfunk und zur Verbreitung von…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Fernmeldeturm_Wardb%C3%B6hmen_%28Bergen%29_IMG_1977.jpg/500px-Fernmeldeturm_Wardb%C3%B6hmen_%28Bergen%29_IMG_1977.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1474722",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-bovenden",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Fernmeldeturm Bovenden",
    "englishName": "Fernmeldeturm Bovenden",
    "localizedNames": {
      "en": "Fernmeldeturm Bovenden",
      "de": "Sender Bovenden"
    },
    "locality": "Bovenden",
    "lat": 51.583017,
    "lng": 9.956145,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Bovenden",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Göttingen 2"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 155,
      "elevationMeters": 350,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1972,
      "yearOperational": 1973,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Bovenden steht auf dem ca. 350 m hohen bewaldeten Osterberg östlich von Bovenden und südlich des Dorfes Eddigehausen sowie der Burg Plesse.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Fernmeldeturm_Bovenden.JPG/500px-Fernmeldeturm_Bovenden.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1413222",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-broitzem",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Fernmeldeturm Broitzem",
    "englishName": "Fernmeldeturm Broitzem",
    "localizedNames": {
      "en": "Fernmeldeturm Broitzem",
      "de": "Fernmeldeturm Broitzem"
    },
    "locality": "Broitzem (Braunschweig)",
    "lat": 52.226978,
    "lng": 10.474236,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Broitzem",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Braunschweig 3"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 154.7,
      "antennaHeightMeters": 78,
      "elevationMeters": 107,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1971,
      "yearOperational": 1971,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Broitzem ist ein Funkturm und befindet sich im Ortsteil Broitzem der Stadt Braunschweig auf dem Steinberg. Es ist eine Sendeanlage der Deutschen Telekom/Deutsche Funkturm.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/2010-03-23_Broitzem-TV-Turm.JPG/500px-2010-03-23_Broitzem-TV-Turm.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407030",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-cremlingen-abbenrode",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Sender Cremlingen-Abbenrode",
    "englishName": "Cremlingen transmitter",
    "localizedNames": {
      "en": "Cremlingen transmitter",
      "de": "Sender Cremlingen-Abbenrode"
    },
    "locality": "Cremlingen",
    "lat": 52.2934,
    "lng": 10.72,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Cremlingen-Abbenrode",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 100,
      "structureType": "Anlage",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1962,
      "yearDecommissioned": 2018,
      "operatingStatus": "historical",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Rundfunksendestelle_Cremlingen-Abbenrode.JPG/500px-Rundfunksendestelle_Cremlingen-Abbenrode.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270172",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-uberseesender-eilvese",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Überseesender Eilvese",
    "englishName": "Eilvese transmitter",
    "localizedNames": {
      "en": "Eilvese transmitter",
      "ja": "アイルヴェーゼ送信機",
      "de": "Überseesender Eilvese"
    },
    "locality": "Eilvese (Neustadt am Rübenberge)",
    "lat": 52.527778,
    "lng": 9.406667,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/%C3%9Cberseesender_Eilvese",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "OUI"
      ],
      "facilityType": "historical-transmitter",
      "elevationMeters": 43,
      "structureType": "Anlage",
      "yearDecommissioned": 1931,
      "operatingStatus": "historical",
      "facilityDescription": "Der Überseesender Eilvese war seit seiner Inbetriebnahme 1914 bis zu seinem Abriss 1931 eine Sendeanlage nahe Eilvese bei Neustadt am Rübenberge im heutigen Niedersachsen. Die Anlage wurde im Toten Moor auf einer…",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/5/5a/Telefunkenturm_-_Ansichtskarte_Rolf_%26_Co.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "wikidataId": "Q333551",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-gottingen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Göttingen",
    "englishName": "Göttingen",
    "localizedNames": {
      "ko": "괴팅겐",
      "en": "Göttingen",
      "ja": "ゲッティンゲン",
      "zhTW": "哥廷根",
      "de": "Göttingen"
    },
    "locality": "Göttingen district",
    "lat": 51.533889,
    "lng": 9.935556,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/G%C3%B6ttingen",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 150,
      "elevationMeters": 150,
      "yearBuilt": 953,
      "operatingStatus": "historical",
      "facilityDescription": "Göttingen ( [ˈɡœtɪŋən], niederdeutsch Chöttingen) ist eine Universitätsstadt in Südniedersachsen. Mit einem Anteil von rund 26 Prozent Studenten an der Bevölkerung ist das städtische Leben stark vom Bildungs- und…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/DEU_Goettingen_COA.svg/500px-DEU_Goettingen_COA.svg.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "https://www.goettingen.de/",
      "wikidataId": "Q3033",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-grafensundern",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Fernmeldeturm Grafensundern",
    "englishName": "Fernmeldeturm Grafensundern",
    "localizedNames": {
      "en": "Fernmeldeturm Grafensundern",
      "de": "Fernmeldeturm Grafensundern"
    },
    "locality": "Hagen a.T.W.",
    "lat": 52.181085,
    "lng": 8.036821,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Grafensundern",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 60,
      "elevationMeters": 312,
      "structureType": "Stahl (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1965,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Grafensundern ist ein 60 m hoher Sendeturm in Stahlfachwerkkonstruktion. Obwohl sich der Senderstandort 10 km südlich von Osnabrück befindet, wird er wegen seiner Zugehörigkeit zum Landkreis auch…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/SendeturmGrafensundern.jpg/500px-SendeturmGrafensundern.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q27651741",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-hohbeck",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Sender Höhbeck",
    "englishName": "Gartow-Höhbeck transmitter",
    "localizedNames": {
      "en": "Gartow-Höhbeck transmitter",
      "de": "Sender Höhbeck"
    },
    "locality": "Höhbeck",
    "lat": 53.065483,
    "lng": 11.442806,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_H%C3%B6hbeck",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Gartow"
      ],
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 69,
      "structureType": "Anlage",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Höhbeck (interne Bezeichnung: Funkübertragungsstelle Gartow) ist eine Sendeanlage der Deutschen Telekom AG für Richtfunk sowie zur Verbreitung von UKW-Programmen. Sie befindet sich auf der bis zu 76 Meter…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/H%C3%B6hbeck2148.JPG/500px-H%C3%B6hbeck2148.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1600078",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-rosengarten",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Fernmeldeturm Rosengarten",
    "englishName": "Fernmeldeturm Rosengarten",
    "localizedNames": {
      "en": "Fernmeldeturm Rosengarten",
      "de": "Fernmeldeturm Rosengarten"
    },
    "locality": "Gannaberg in den Harburger Bergen bei Rosengarten",
    "lat": 53.396682,
    "lng": 9.865599,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Rosengarten",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 139,
      "elevationMeters": 149,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Rosengarten ist ein Mitte der 1990er Jahre errichteter und 161 m hoher Typenturm bei Langenrehm im niedersächsischen Landkreis Harburg. Der Fernmeldeturm steht etwa 120 m südwestlich vom Gipfel des…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Rosengarten_Sender.jpg/500px-Rosengarten_Sender.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407102",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-schinkelturm-osnabruck",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Schinkelturm Osnabrück",
    "englishName": "Schinkelturm",
    "localizedNames": {
      "en": "Schinkelturm",
      "de": "Schinkelturm"
    },
    "locality": "Schinkelberg bei Osnabrück",
    "lat": 52.295094,
    "lng": 8.104306,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Schinkelturm_(Osnabr%C3%BCck)",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Fernmeldeturm Osnabrück 8"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 158,
      "antennaHeightMeters": 108,
      "elevationMeters": 126,
      "structureType": "Beton/Stahl/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1976,
      "yearOperational": 1977,
      "operatingStatus": "active",
      "facilityDescription": "Schinkelturm wird der Fernmeldeturm auf dem Schinkelberg in Osnabrück genannt. Die interne Bezeichnung des Turmes lautet FMT Osnabrück 8 (OBK 8).",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Schinkelberg_11.jpg/500px-Schinkelberg_11.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1558717",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-sibbesse",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Fernmeldeturm Sibbesse",
    "englishName": "Fernmeldeturm Sibbesse",
    "localizedNames": {
      "en": "Fernmeldeturm Sibbesse",
      "de": "Fernmeldeturm Sibbesse"
    },
    "locality": "Griesberg bei Bad Salzdetfurth",
    "lat": 52.06205,
    "lng": 9.960856,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Sibbesse",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Sibbesse 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 128,
      "elevationMeters": 357,
      "structureType": "Turm",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1973,
      "yearOperational": 1973,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Sibbesse bei Bad Salzdetfurth im niedersächsischen Landkreis Hildesheim ist ein 1973 von der Deutschen Bundespost auf dem Griesberg (358,9 m ü. NHN), dem höchsten Berg des Hildesheimer Waldes,…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Fernmeldeturm_Sibbesee_05.jpg/500px-Fernmeldeturm_Sibbesee_05.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q15110668",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-solling",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Niedersachsen",
    "originalName": "Fernmeldeturm Solling",
    "englishName": "Fernmeldeturm Solling",
    "localizedNames": {
      "en": "Fernmeldeturm Solling",
      "de": "Fernmeldeturm Solling"
    },
    "locality": "Hardegsen",
    "lat": 51.70745,
    "lng": 9.754606,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Solling",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 159,
      "antennaHeightMeters": 25,
      "elevationMeters": 422,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1962,
      "yearOperational": 1962,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Solling ist ein 159 Meter hoher Fernmeldeturm der Deutschen Funkturm, der 1962 westlich von Espol im Solling, Niedersachsen (Deutschland) errichtet wurde. Der Fernmeldeturm Solling ist ein Typenturm…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Fernmeldeturm_Solling.jpg/500px-Fernmeldeturm_Solling.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407111",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-mulleklenkes",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Mulleklenkes",
    "englishName": "Mulleklenkes",
    "localizedNames": {
      "en": "Mulleklenkes",
      "de": "Mulleklenkes"
    },
    "locality": "Karlshöhe, Südweg, 52074 Aachen",
    "lat": 50.745636,
    "lng": 6.043192,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Mulleklenkes",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 133,
      "elevationMeters": 342,
      "structureType": "Beton/Stahlbeton (Turm)",
      "operator": "Deutsche Funkturm",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1984,
      "yearOperational": 1984,
      "operatingStatus": "active",
      "facilityDescription": "Der Mulleklenkes ist ein etwa 7 km südwestlich des Aachener Stadtzentrums gelegener Sendeturm. Er steht auf der Karlshöhe, einem Höhenzug im Aachener Stadtwald, nahe dem Dreiländereck und in unmittelbarer Nähe zur…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/MulleKlenkes.JPG/500px-MulleKlenkes.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1554332",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-bodefeld",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Fernmeldeturm Bödefeld",
    "englishName": "Fernmeldeturm Bödefeld",
    "localizedNames": {
      "en": "Fernmeldeturm Bödefeld",
      "de": "Fernmeldeturm Bödefeld"
    },
    "locality": "Schmallenberg",
    "lat": 51.206008,
    "lng": 8.377222,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_B%C3%B6defeld",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 173,
      "elevationMeters": 793,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1967,
      "yearOperational": 1968,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Bödefeld, auch Fernmeldeturm Hochsauerland/Schmallenberg, Fernmeldeturm Hunau, Fernsehturm Hunau oder Hunau-Turm genannt, ist ein 173 m hoher Fernmeldeturm der Deutschen Funkturm auf der im…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Fernmeldeturm_B%C3%B6defeld.jpg/500px-Fernmeldeturm_B%C3%B6defeld.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407031",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-colonius",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Colonius",
    "englishName": "Colonius",
    "localizedNames": {
      "en": "Colonius",
      "de": "Colonius"
    },
    "locality": "Köln-Neustadt-Nord",
    "lat": 50.947128,
    "lng": 6.931883,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Colonius",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Köln 8"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 266,
      "antennaHeightMeters": 166,
      "elevationMeters": 53,
      "antennaType": "April 2004",
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1978,
      "yearOperational": 1981,
      "operatingStatus": "active",
      "facilityDescription": "Der Colonius ist der Fernmeldeturm an der Inneren Kanalstraße in Köln-Neustadt-Nord. Er wurde ab 1978 gebaut und am 3.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Cologne_telecommunications_tower_Colonius.jpg/500px-Cologne_telecommunications_tower_Colonius.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q153646",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernsehturm-essen",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Fernsehturm Essen",
    "englishName": "Fernsehturm Essen",
    "localizedNames": {
      "en": "Fernsehturm Essen",
      "de": "Fernsehturm Essen"
    },
    "locality": "Essen",
    "lat": 51.447513,
    "lng": 6.99665,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernsehturm_Essen",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 159,
      "elevationMeters": 95,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Fernsehturm Essen ist ein Fernmeldeturm südwestlich des Stadtzentrums von Essen im Stadtteil Holsterhausen. Der 159 Meter hohe Fernsehturm wurde von der Deutschen Bundespost errichtet und gehört heute der…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Funkturm-Essen-2013.jpg/500px-Funkturm-Essen-2013.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q15270956",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-hunenburg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Fernmeldeturm Hünenburg",
    "englishName": "Hünenburg Telecommunication Tower",
    "localizedNames": {
      "en": "Hünenburg Telecommunication Tower",
      "de": "Fernmeldeturm Hünenburg"
    },
    "locality": "Bielefeld",
    "lat": 52.01465,
    "lng": 8.474256,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_H%C3%BCnenburg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 165,
      "antennaHeightMeters": 49.6,
      "elevationMeters": 310,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1972,
      "yearOperational": 1972,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Hünenburg ist ein 164 m hoher Fernmeldeturm der Deutschen Funkturm, einer Tochterfirma der Deutschen Telekom. Er wurde 1972 von der Deutschen Bundespost auf der Hünenburg in Bielefeld im heutigen…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Bielefelder_Fernmeldeturm_H%C3%BCnenburg.JPG/500px-Bielefelder_Fernmeldeturm_H%C3%BCnenburg.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407071",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-jakobsberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Fernmeldeturm Jakobsberg",
    "englishName": "Jakobsberg Telecommunication Tower",
    "localizedNames": {
      "en": "Jakobsberg Telecommunication Tower",
      "de": "Fernmeldeturm Jakobsberg"
    },
    "locality": "Porta Westfalica",
    "lat": 52.24147,
    "lng": 8.93671,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Jakobsberg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Minden 2"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 142,
      "elevationMeters": 235,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1974,
      "yearOperational": 1979,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Jakobsberg (interne Bezeichnung: Funkübertragungsstelle Minden 2) steht auf dem 235,2 m ü. NHN hohen Jakobsberg in der ostwestfälischen Stadt Porta Westfalica.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/FMT_Porta_Westfalica.JPG/500px-FMT_Porta_Westfalica.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407073",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-kurzwellenzentrum-julich",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Nordrhein-Westfalen",
    "originalName": "Kurzwellenzentrum Jülich",
    "englishName": "Jülich radio transmitter",
    "localizedNames": {
      "en": "Jülich radio transmitter",
      "de": "Kurzwellenzentrum Jülich"
    },
    "locality": "Jülich",
    "lat": 50.948,
    "lng": 6.363,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Kurzwellenzentrum_J%C3%BClich",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 106,
      "structureType": "Anlage",
      "yearDecommissioned": 2010,
      "operatingStatus": "historical",
      "facilityDescription": "Das Kurzwellenzentrum Jülich war ein Standort mehrerer Sendeanlagen in den Bereichen Kurzwelle und Mittelwelle zwischen Jülich und Mersch.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Rundfunksendeanstalt_J%C3%BClich_-_Christian_Vision_%287626-7-8%29.jpg/500px-Rundfunksendeanstalt_J%C3%BClich_-_Christian_Vision_%287626-7-8%29.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1454025",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-sambach",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Sambach",
    "englishName": "AFN-Sender Sambach",
    "localizedNames": {
      "en": "AFN-Sender Sambach",
      "de": "Sender Sambach"
    },
    "locality": "Otterbach-Sambach",
    "lat": 49.490833,
    "lng": 7.7175,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Sambach",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 136,
      "elevationMeters": 216,
      "structureType": "Stahl (Mast)",
      "owner": "American Forces Network",
      "yearBuilt": 1953,
      "yearOperational": 1953,
      "yearDecommissioned": 2014,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Sambach war eine 1953 in Betrieb genommene Einrichtung des American Forces Network (AFN) zur Verbreitung des Radioprogramms \"AFN PowerNet\" auf mit 10 kW-Sendeleistung für den Raum Kaiserslautern. Er lag…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Sendemast_Sembach.png/500px-Sendemast_Sembach.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q17521039",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-bad-kreuznach",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Fernmeldeturm Bad Kreuznach",
    "englishName": "Fernmeldeturm Bad Kreuznach",
    "localizedNames": {
      "de": "Fernmeldeturm Bad Kreuznach"
    },
    "locality": "Traisen",
    "lat": 49.826867,
    "lng": 7.833822,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Bad_Kreuznach",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 127,
      "elevationMeters": 327,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Schanzenkopf ist eine Sendeanlage für UKW-Hörfunk auf dem Schanzenkopf bei Bad Kreuznach. Das Betriebsgelände des Fernmeldeturms befindet sich auf der Gemarkung der Stadt Bad Kreuznach.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/PXL_20230504_111004826.jpg/500px-PXL_20230504_111004826.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407021",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-heckenbach-schoneberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Fernmeldeturm Heckenbach-Schöneberg",
    "englishName": "Fernmeldeturm Heckenbach-Schöneberg",
    "localizedNames": {
      "de": "Fernmeldeturm Heckenbach-Schöneberg"
    },
    "locality": "Schöneberg bei Heckenbach",
    "lat": 50.431417,
    "lng": 7.070456,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Heckenbach-Sch%C3%B6neberg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 154,
      "elevationMeters": 674,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Heckenbach-Schöneberg ist ein 154 Meter hoher Fernmeldeturm aus Stahlbeton auf dem Schöneberg in der Ortsgemeinde Heckenbach im Landkreis Ahrweiler in Rheinland-Pfalz. Der Typenturm der heutigen…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Fernmeldeturm_Heckenbach-Sch%C3%B6neberg.jpg/500px-Fernmeldeturm_Heckenbach-Sch%C3%B6neberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407061",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-ludwigshafen-am-rhein",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Fernmeldeturm Ludwigshafen am Rhein",
    "englishName": "Fernmeldeturm Ludwigshafen am Rhein",
    "localizedNames": {
      "en": "Fernmeldeturm Ludwigshafen am Rhein",
      "de": "Fernmeldeturm Ludwigshafen am Rhein"
    },
    "locality": "Ludwigshafen am Rhein",
    "lat": 49.474436,
    "lng": 8.423928,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Ludwigshafen_am_Rhein",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 138,
      "elevationMeters": 92,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Ludwigshafen am Rhein ist eine Sendeanlage für UKW-Hörfunk in Ludwigshafen am Rhein. Der 138 Meter hohe Fernmeldeturm der Deutschen Funkturm wurde als Typenturm erbaut.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Fachhochschule_in_Ludwigshafen_05.jpg/500px-Fachhochschule_in_Ludwigshafen_05.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407088",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-fernmeldeturm-trier-petrisberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Fernmeldeturm Trier-Petrisberg",
    "englishName": "Fernmeldeturm Trier-Petrisberg",
    "localizedNames": {
      "en": "Fernmeldeturm Trier-Petrisberg",
      "de": "Fernmeldeturm Trier-Petrisberg"
    },
    "locality": "Petrisberg bei Trier",
    "lat": 49.754397,
    "lng": 6.664911,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernmeldeturm_Trier-Petrisberg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 132,
      "elevationMeters": 261,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Fernmeldeturm Trier-Petrisberg ist eine Sendeanlage für UKW-Hörfunk und Fernsehen auf dem Petrisberg in Trier. Der 132 m hohe Fernmeldeturm ist im Besitz der Deutsche Funkturm GmbH und wurde als Typenturm erbaut.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Trier_Fernmeldeturm_BW_2013-07-08_12-32-25.JPG/500px-Trier_Fernmeldeturm_BW_2013-07-08_12-32-25.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1406236",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-alf-bullay",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Alf-Bullay",
    "englishName": "Sender Alf-Bullay",
    "localizedNames": {
      "de": "Sender Alf-Bullay"
    },
    "locality": "Bullay",
    "lat": 50.049561,
    "lng": 7.151253,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Alf-Bullay",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 331,
      "structureType": "Turm",
      "owner": "Südwestrundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Alf-Bullay ist ein Füllsender des Südwestrundfunks (ehemals Südwestfunk) für Hörfunk. Er befindet sich auf dem König, einer Erhebung östlich der Gemeinde Bullay.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Funkturm_Bullay_Alf.jpg/500px-Funkturm_Bullay_Alf.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270064",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-bad-kreuznach-kauzenburg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Bad Kreuznach-Kauzenburg",
    "englishName": "Sender Bad Kreuznach-Kauzenburg",
    "localizedNames": {
      "en": "Sender Bad Kreuznach-Kauzenburg",
      "de": "Sender Bad Kreuznach-Kauzenburg"
    },
    "locality": "Bad Kreuznach",
    "lat": 49.845003,
    "lng": 7.855022,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Bad_Kreuznach-Kauzenburg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "structureHeightMeters": 38,
      "elevationMeters": 137,
      "structureType": "Stahl (Turm)",
      "owner": "Südwestrundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Bad Kreuznach-Kauzenburg ist eine Sendeanlage des Südwestrundfunks für UKW-Hörfunk an der Kauzenburg in Bad Kreuznach.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Kauzenburg_%28Bad_Kreuznach%29.JPG/500px-Kauzenburg_%28Bad_Kreuznach%29.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1568930",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-bad-marienberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Bad Marienberg",
    "englishName": "Sender Bad Marienberg",
    "localizedNames": {
      "en": "Sender Bad Marienberg",
      "de": "Sender Bad Marienberg"
    },
    "locality": "Bad Marienberg",
    "lat": 50.663678,
    "lng": 7.959272,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Bad_Marienberg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 180,
      "elevationMeters": 554,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1967,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Bad Marienberg ist eine Sendeanlage der Deutschen Funkturm am nordöstlichen Stadtrand von Bad Marienberg im Westerwaldkreis.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/MK10727_Sender_Bad_Marienberg.jpg/500px-MK10727_Sender_Bad_Marienberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270075",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-bendorf-vierwindenhohe",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Bendorf-Vierwindenhöhe",
    "englishName": "Sender Bendorf-Vierwindenhöhe",
    "localizedNames": {
      "de": "Sender Bendorf-Vierwindenhöhe"
    },
    "locality": "Bendorf",
    "lat": 50.416783,
    "lng": 7.590503,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Bendorf-Vierwindenh%C3%B6he",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "radio-mast",
      "elevationMeters": 177,
      "structureType": "Mast",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Bendorf-Vierwindenhöhe ist eine Sendeeinrichtung für UKW-Rundfunk in Bendorf. Er versorgt die Stadt Koblenz und das Neuwieder Becken mit Radioprogrammen.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Sender_Bendorf-Vierwindenh%C3%B6he_2009.jpg/500px-Sender_Bendorf-Vierwindenh%C3%B6he_2009.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270095",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-bleialf",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Bleialf",
    "englishName": "Bleialf transmitter",
    "localizedNames": {
      "en": "Bleialf transmitter",
      "de": "Sender Bleialf"
    },
    "locality": "Bleialf",
    "lat": 50.240103,
    "lng": 6.336486,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Bleialf",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "elevationMeters": 642,
      "structureType": "Stahl (Turm)",
      "owner": "Südwestrundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Bleialf ist ein Füllsender des Südwestrundfunks für UKW-Radio und terrestrisches Fernsehen, 642 m ü. NN. Er steht in der Nähe von Bleialf-Buchet in der rheinland-pfälzischen West-Eifel.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Sender_Bleialf.jpg/500px-Sender_Bleialf.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270119",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-boppard-fleckertshohe",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Boppard-Fleckertshöhe",
    "englishName": "Sender Boppard",
    "localizedNames": {
      "en": "Sender Boppard",
      "de": "Sender Boppard-Fleckertshöhe"
    },
    "locality": "Boppard",
    "lat": 50.186078,
    "lng": 7.604397,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Boppard-Fleckertsh%C3%B6he",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 100,
      "elevationMeters": 523,
      "structureType": "Stahl (Turm)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Boppard-Fleckertshöhe ist eine Sendeeinrichtung für UKW-Rundfunk in Boppard. Der 100 Meter hohe Hybridturm mit Stahlfachwerkunterbau befindet sich auf der Fleckertshöhe.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Sendemast_in_Fleckertsh%C3%B6he_Juni_2021.tif/lossy-page1-500px-Sendemast_in_Fleckertsh%C3%B6he_Juni_2021.tif.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270137",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-kalmit",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Kalmit",
    "englishName": "Sendeturm Kalmit",
    "localizedNames": {
      "en": "Sendeturm Kalmit",
      "de": "Sender Kalmit"
    },
    "locality": "Maikammer",
    "lat": 49.3194,
    "lng": 8.082,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Kalmit",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 670,
      "structureType": "Anlage",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Kalmit ist eine Sendeanlage für UKW-Hörfunk auf der Kalmit im Pfälzerwald.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Kalmit_02.jpg/500px-Kalmit_02.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270339",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-kirn-gauskopf",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Kirn-Gauskopf",
    "englishName": "Sender Kirn-Gauskopf",
    "localizedNames": {
      "de": "Sender Kirn-Gauskopf"
    },
    "locality": "Kirn",
    "lat": 49.778669,
    "lng": 7.459272,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Kirn-Gauskopf",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 369,
      "structureType": "Stahl (Turm)",
      "owner": "Südwestrundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Kirn-Gauskopf ist eine Sendeanlage des Südwestrundfunks für UKW-Hörfunk auf dem Gauskopf südlich von Kirn in Rheinland-Pfalz.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/de/thumb/c/cb/Sender_Gauskopf.jpg/500px-Sender_Gauskopf.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270362",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-koblenz",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Koblenz",
    "englishName": "Koblenz radio transmitter",
    "localizedNames": {
      "en": "Koblenz radio transmitter",
      "de": "Sender Koblenz"
    },
    "locality": "Koblenz",
    "lat": 50.375278,
    "lng": 7.585,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Koblenz",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 107,
      "elevationMeters": 84,
      "structureType": "Holz/Stahl (Turm)",
      "owner": "Reichspost",
      "yearBuilt": 1934,
      "yearOperational": 1935,
      "yearDecommissioned": 1974,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Koblenz war eine Sendeanlage in Koblenz. Der 1935 errichtete Sender für Mittelwellenrundfunk im Stadtteil Lützel wurde 1974 abgerissen.",
      "wikidataId": "Q877994",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-nahetal",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Nahetal",
    "englishName": "Sender Nahetal",
    "localizedNames": {
      "de": "Sender Nahetal"
    },
    "locality": "Idar-Oberstein",
    "lat": 49.697322,
    "lng": 7.321211,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Nahetal",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 318,
      "structureType": "Stahl (Turm)",
      "owner": "Südwestrundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Nahetal ist eine Sendeanlage des Südwestrundfunks für UKW-Hörfunk auf dem Volkesberg in Idar-Oberstein. Er befindet sich südlich des Bahnhofs Idar-Oberstein und wird von den Straßen „Klinkstraße“ und…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/de/thumb/f/fa/Sender_nahetal.jpg/500px-Sender_nahetal.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270467",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-altenahr",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Altenahr",
    "englishName": "Sender Altenahr",
    "localizedNames": {
      "de": "Sender Altenahr"
    },
    "locality": "Mayschoß",
    "lat": 50.504689,
    "lng": 7.016369,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Altenahr",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 505,
      "structureType": "Stahl (Turm)",
      "owner": "Südwestrundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Altenahr ist ein Füllsender des Südwestrundfunks (ehemals des Südwestfunks) für Hörfunk. Er befindet sich nördlich des Steinerbergs auf der Gemarkung der Gemeinde Mayschoß.",
      "wikidataId": "Q2270066",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-schnee-eifel",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Schnee-Eifel",
    "englishName": "Schnee-Eifel transmitter",
    "localizedNames": {
      "en": "Schnee-Eifel transmitter",
      "de": "Sender Schnee-Eifel"
    },
    "locality": "Berg Schwarzer Mann bei Bleialf",
    "lat": 50.254708,
    "lng": 6.358919,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Schnee-Eifel",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "radio-mast",
      "structureHeightMeters": 105,
      "elevationMeters": 690,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1965,
      "yearOperational": 1965,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Schnee-Eifel ist eine 1965 errichtete Sendeanlage der Deutschen Funkturm für UKW und DAB+ auf dem Schwarzen Mann bei Bleialf in der gleichnamigen Landschaft Schnee-Eifel. Sie steht 690 m ü.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/1031511_Sender_Schnee-Eifel.jpg/500px-1031511_Sender_Schnee-Eifel.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2800434",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-trier",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Trier",
    "englishName": "Transmitter Trier",
    "localizedNames": {
      "en": "Transmitter Trier",
      "de": "Sender Trier"
    },
    "locality": "Trier",
    "lat": 49.770208,
    "lng": 6.657744,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Trier",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 107,
      "elevationMeters": 138,
      "structureType": "Holz (Turm)",
      "yearBuilt": 1932,
      "yearOperational": 1933,
      "yearDecommissioned": 1945,
      "operatingStatus": "historical",
      "facilityDescription": "Der Mittelwellensender Trier wurde 1932 ins Leben gerufen. Er befand sich in der Ruwerer Straße 16 (heute: Herzogenbuscher Straße) in Trier-Nord und verwendete von seiner Inbetriebnahme am 19.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Trier%2C_Sender_auf_dem_Gel%C3%A4nde_der_J%C3%A4gerkaserne_%28Nord%29_193503.jpg/500px-Trier%2C_Sender_auf_dem_Gel%C3%A4nde_der_J%C3%A4gerkaserne_%28Nord%29_193503.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q877691",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-trier-markusberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Rheinland-Pfalz",
    "originalName": "Sender Trier-Markusberg",
    "englishName": "Sender Trier-Markusberg",
    "localizedNames": {
      "en": "Sender Trier-Markusberg",
      "de": "Sender Trier-Markusberg"
    },
    "locality": "Trier",
    "lat": 49.756794,
    "lng": 6.611989,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Trier-Markusberg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "elevationMeters": 331,
      "structureType": "Turm",
      "owner": "Südwestrundfunk",
      "yearBuilt": 1958,
      "yearOperational": 1958,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Trier-Markusberg ist eine Sendeeinrichtung des Südwestrundfunks für UKW-Hörfunk auf dem Markusberg in Trier. Der Mittelwellensender Trier wurde 1958 hierher verlegt und war bis 1974 in Betrieb.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Markusberg_vom_petrisberg.jpg/500px-Markusberg_vom_petrisberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1705109",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-heusweiler",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Saarland",
    "originalName": "Sender Heusweiler",
    "englishName": "Heusweiler radio transmitter",
    "localizedNames": {
      "en": "Heusweiler radio transmitter",
      "de": "Sender Heusweiler"
    },
    "locality": "Heusweiler",
    "lat": 49.3451,
    "lng": 6.9145,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Heusweiler",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 288,
      "structureType": "Anlage",
      "owner": "Saarländischer Rundfunk",
      "yearDecommissioned": 2015,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Heusweiler war ein Mittelwellensender des Saarländischen Rundfunks nördlich von Heusweiler.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Sender_Heusweiler.jpg/500px-Sender_Heusweiler.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q509140",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-felsberg-berus",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Saarland",
    "originalName": "Sender Felsberg-Berus",
    "englishName": "Longwave transmitter Europe 1",
    "localizedNames": {
      "en": "Longwave transmitter Europe 1",
      "de": "Sender Felsberg-Berus"
    },
    "locality": "Überherrn",
    "lat": 49.28,
    "lng": 6.678,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Felsberg-Berus",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 385,
      "antennaType": "30. November 2020",
      "structureType": "Beton/Eisen/Holz/Metall/Stahl/Aluminium/Stahlbeton/Stein/Sandstein (Anlage)",
      "owner": "Broadcasting Center Europe (BCE), Gemeinde Überherrn (seit 2016)",
      "yearDecommissioned": 2020,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Felsberg-Berus war ein Langwellensender in der Gemeinde Überherrn im Landkreis Saarlouis im Saarland, der zuletzt von der Broadcasting Center Europe (BCE), einer Tochtergesellschaft der RTL Group,…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Felsberg-Berus_Antennen.jpg/500px-Felsberg-Berus_Antennen.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q896321",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-puttlingen-schoksberg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Saarland",
    "originalName": "Sender Püttlingen-Schoksberg",
    "englishName": "Transmitter Riegelsberg",
    "localizedNames": {
      "en": "Transmitter Riegelsberg",
      "de": "Sender Riegelsberg-Schoksberg"
    },
    "locality": "Püttlingen",
    "lat": 49.291317,
    "lng": 6.921486,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_P%C3%BCttlingen-Schoksberg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Heusweiler 2"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 288.5,
      "elevationMeters": 375,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1976,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Sendemast_Riegelsberg.jpg/500px-Sendemast_Riegelsberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1348121",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-bernburg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen-Anhalt",
    "originalName": "Sender Bernburg",
    "englishName": "Sender Bernburg",
    "localizedNames": {
      "de": "Sender Bernburg"
    },
    "locality": "Bernburg (Saale)",
    "lat": 51.808333,
    "lng": 11.722778,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Bernburg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 40,
      "elevationMeters": 87,
      "structureType": "Stahl (Mast)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Bernburg ist eine Einrichtung der Deutschen Telekom AG zur Verbreitung von Rundfunk-Programmen.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Sender_Bernburg.jpg/500px-Sender_Bernburg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270106",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-burg",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen-Anhalt",
    "originalName": "Sender Burg",
    "englishName": "Burg AM transmitter",
    "localizedNames": {
      "en": "Burg AM transmitter",
      "zhCN": "Burg中波发射台",
      "zhTW": "Burg中波發射臺",
      "de": "Sender Burg"
    },
    "locality": "Burg",
    "lat": 52.287,
    "lng": 11.897,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Burg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "longwave-transmitter",
      "elevationMeters": 42,
      "structureType": "Anlage",
      "owner": "Media Broadcast",
      "operatingStatus": "inactive",
      "facilityDescription": "Der Sender Burg von Media Broadcast für Rundfunk im Lang- und Mittelwellenbereich befindet sich im Ortsteil Brehm von Burg (bei Magdeburg). Die beiden markantesten Bauwerke dieser Anlage sind ein 324 Meter hoher…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Sendeanlagen_Burg.jpg/500px-Sendeanlagen_Burg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q876584",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-funkturm-leipzig",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen",
    "originalName": "Funkturm Leipzig",
    "englishName": "Funkturm Leipzig",
    "localizedNames": {
      "en": "Funkturm Leipzig",
      "de": "Funkturm Leipzig"
    },
    "locality": "Leipzig Zentrum-Südost",
    "lat": 51.313545,
    "lng": 12.392855,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Funkturm_Leipzig",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Leipzig 111"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 191,
      "structureType": "Stahl (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 2015,
      "yearOperational": 2016,
      "operatingStatus": "active",
      "facilityDescription": "Der Funkturm Leipzig ist ein 2015 errichteter 191 Meter hoher Sendeturm im Ortsteil Zentrum-Südost in Leipzig (Sachsen) zur Verbreitung des digitalen terrestrischen Fernsehens (DVB-T2) und des Digitalradios (DAB+).",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Leipzig_-_Puschstra%C3%9Fe_%2B_Funkturm_01_ies.jpg/500px-Leipzig_-_Puschstra%C3%9Fe_%2B_Funkturm_01_ies.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q19843410",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-schornstein-des-heizwerkes-max-reimann",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen",
    "originalName": "Schornstein des Heizwerkes, „Max Reimann“",
    "englishName": "DVB-T-Sendeturm Leipzig",
    "localizedNames": {
      "en": "DVB-T-Sendeturm Leipzig",
      "de": "Schornstein des Heizwerkes „Max Reimann“"
    },
    "locality": "Leipzig",
    "lat": 51.310375,
    "lng": 12.387764,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Schornstein_des_Heizwerkes_%E2%80%9EMax_Reimann%E2%80%9C",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 170,
      "elevationMeters": 126,
      "antennaType": "1. Oktober 2005",
      "structureType": "Beton (Turm)",
      "yearBuilt": 1986,
      "yearOperational": 1987,
      "yearDecommissioned": 2016,
      "operatingStatus": "historical",
      "facilityDescription": "Der Schornstein des Heizwerkes „Max Reimann“ diente von 1987 bis 1996 zur Rauchgasabführung des Braunkohle-Heizwerkes in Leipzig-Connewitz. Von 2005 bis 2016 wurde er mit einem aufgesetzten Antennenmast als…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Schornsteinheizkraftwerksued100923.JPG/500px-Schornsteinheizkraftwerksued100923.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1156026",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-wilsdruff",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen",
    "originalName": "Sender Wilsdruff",
    "englishName": "Wilsdruff transmitter",
    "localizedNames": {
      "en": "Wilsdruff transmitter",
      "de": "Sender Wilsdruff"
    },
    "locality": "Wilsdruff",
    "lat": 51.058628,
    "lng": 13.507481,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Wilsdruff",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 153,
      "elevationMeters": 315,
      "structureType": "Stahl (Mast)",
      "yearBuilt": 1952,
      "yearOperational": 1954,
      "yearDecommissioned": 2013,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Wilsdruff war ein Rundfunksender für Mittelwelle, der von 1954 bis 2013 nahe der Kleinstadt Wilsdruff bei Dresden in Betrieb war. Der Komplex gilt als eine der letzten erhaltenen Sendeanlagen ihrer Art in…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Funkmast_wilsdruff.jpg/500px-Funkmast_wilsdruff.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270701",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sendeturm-chemnitz-reichenhain",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen",
    "originalName": "Sendeturm Chemnitz-Reichenhain",
    "englishName": "Sendeturm Chemnitz-Reichenhain",
    "localizedNames": {
      "de": "Sendeturm Chemnitz-Reichenhain"
    },
    "locality": "Chemnitz-Reichenhain",
    "lat": 50.799925,
    "lng": 12.965756,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sendeturm_Chemnitz-Reichenhain",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 99,
      "elevationMeters": 429,
      "antennaType": "13. Juni 2007",
      "structureType": "Stahl (Turm)",
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Sendeturm_Chemnitz-Reichenhain.jpg/500px-Sendeturm_Chemnitz-Reichenhain.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270733",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-reichenbach-oberlausitz",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen",
    "originalName": "Sender Reichenbach/Oberlausitz",
    "englishName": "Sender Reichenbach/O.L.",
    "localizedNames": {
      "de": "Sender Reichenbach/Oberlausitz"
    },
    "locality": "Reichenbach/O.L.",
    "lat": 51.145567,
    "lng": 14.80325,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Reichenbach%2FO.L.",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 50,
      "elevationMeters": 238,
      "structureType": "Metall (Mast)",
      "owner": "Media Broadcast",
      "yearBuilt": 1999,
      "yearOperational": 1999,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Reichenbach/Oberlausitz war ein Mittelwellensender mit einer Leistung von 3 kW, der sich nördlich des Stadtgebiets von Reichenbach/O.L. befand.",
      "wikidataId": "Q1639594",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-oschatz",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Sachsen",
    "originalName": "Sender Oschatz",
    "englishName": "radio tower Collmberg",
    "localizedNames": {
      "en": "radio tower Collmberg",
      "de": "Sender Oschatz"
    },
    "locality": "Wermsdorf",
    "lat": 51.303983,
    "lng": 13.009564,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Oschatz",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Oschatz 3"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 104,
      "elevationMeters": 314,
      "structureType": "Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 2004,
      "yearOperational": 2004,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Oschatz ist ein Grundnetzsender der Deutschen Funkturm GmbH zur Ausstrahlung von Hörfunksignalen. Er befindet sich auf dem Collm sechs Kilometer westlich von Oschatz.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Sendeturm_Oschatz.jpg/500px-Sendeturm_Oschatz.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270490",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-ehndorf",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Schleswig-Holstein",
    "originalName": "Sender Ehndorf",
    "englishName": "Ehndorf transmitter",
    "localizedNames": {
      "en": "Ehndorf transmitter",
      "de": "Sender Ehndorf"
    },
    "locality": "Ehndorf",
    "lat": 54.041684,
    "lng": 9.847784,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Ehndorf",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 65,
      "elevationMeters": 13,
      "structureType": "Stahl (Mast)",
      "owner": "Media Broadcast",
      "yearBuilt": 1967,
      "yearOperational": 1967,
      "yearDecommissioned": 2018,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Ehndorf, auch bekannt als Sender Neumünster, war ein Mittelwellensender der Media Broadcast GmbH. Standort ist Ehndorf in Schleswig-Holstein.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Mittelwellensender_Ehndorf.jpg/500px-Mittelwellensender_Ehndorf.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q168611",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-molln",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Schleswig-Holstein",
    "originalName": "Sender Mölln",
    "englishName": "Sender Mölln",
    "localizedNames": {
      "de": "Sender Mölln"
    },
    "locality": "Fuhlenhagen",
    "lat": 53.574689,
    "lng": 10.541053,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_M%C3%B6lln",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 176,
      "elevationMeters": 54,
      "structureType": "Stahl (Mast)",
      "owner": "Norddeutscher Rundfunk",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Mölln ist eine Sendeanlage für Hörfunk und Fernsehen. Sie befindet sich auf dem Lehmberg östlich der Ortschaft Fuhlenhagen, 10 Kilometer von der Stadt Mölln entfernt.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Sender-M%C3%B6lln_20160315_hdr.jpg/500px-Sender-M%C3%B6lln_20160315_hdr.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270452",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-hasenkrug",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Schleswig-Holstein",
    "originalName": "Sender Hasenkrug",
    "englishName": "Hasenkrug transmitter",
    "localizedNames": {
      "en": "Hasenkrug transmitter",
      "de": "Sender Hasenkrug"
    },
    "locality": "Hasenkrug",
    "lat": 53.979622,
    "lng": 9.849711,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hasenkrug",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 182,
      "elevationMeters": 27,
      "structureType": "Stahl (Mast)",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Hasenkrug ist eine Sendeanlage für Hörfunk und Fernsehen. Sie befindet sich auf der Gemarkung der Gemeinde Armstedt südlich von Hasenkrug.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Sender_Hasenkrug.jpg/500px-Sender_Hasenkrug.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270256",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-lubeck-stockelsdorf",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Schleswig-Holstein",
    "originalName": "Sender Lübeck / Stockelsdorf",
    "englishName": "Lübeck transmitter",
    "localizedNames": {
      "en": "Lübeck transmitter",
      "de": "Sender Lübeck"
    },
    "locality": "Stockelsdorf",
    "lat": 53.906969,
    "lng": 10.642094,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_L%C3%BCbeck",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Lübeck 23"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 158,
      "antennaHeightMeters": 99,
      "elevationMeters": 20,
      "structureType": "Beton/Stahl/Stahlbeton (Turm)",
      "owner": "Deutsche Funkturm",
      "yearBuilt": 1975,
      "yearOperational": 1976,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Lübeck ist ein 158 Meter hoher, für die Öffentlichkeit nicht zugänglicher Fernmeldeturm. Er befindet sich in der Gemeinde Stockelsdorf nördlich von Lübeck.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Sender_L%C3%BCbeck.png/500px-Sender_L%C3%BCbeck.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270427",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-wachenbrunn",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Thüringen",
    "originalName": "Sender Wachenbrunn",
    "englishName": "Wachenbrunn transmitter",
    "localizedNames": {
      "en": "Wachenbrunn transmitter",
      "de": "Sender Wachenbrunn"
    },
    "locality": "Wachenbrunn",
    "lat": 50.492778,
    "lng": 10.566389,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Wachenbrunn",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 490,
      "antennaType": "2002–2003",
      "structureType": "Anlage",
      "owner": "Media Broadcast",
      "yearDecommissioned": 2012,
      "operatingStatus": "historical",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Quadratantenne_Wachenbrunn.JPG/500px-Quadratantenne_Wachenbrunn.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270650",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-weida",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Thüringen",
    "originalName": "Sender Weida",
    "englishName": "Sender Weida",
    "localizedNames": {
      "de": "Sender Weida"
    },
    "locality": "Thüringen",
    "lat": 50.77517,
    "lng": 12.07087,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Weida",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Weida war eine Sendeanlage für den Mittelwellen- und Ultrakurzwellenrundfunk der DDR in der Gemeinde Weida. Der Sender Weida strahlte das Programm des Berliner Rundfunks mit 5 kW-Sendeleistung auf…",
      "wikidataId": "Q27657308",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-de-sender-weimar",
    "countryCode": "DE",
    "continent": "Europe",
    "region": "Thüringen",
    "originalName": "Sender Weimar",
    "englishName": "Sender Weimar",
    "localizedNames": {
      "en": "Sender Weimar",
      "de": "Sendeanlage Weimar (Ettersberg)"
    },
    "locality": "Großer Ettersberg bei Weimar",
    "lat": 51.013793,
    "lng": 11.25865,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Weimar_(Ettersberg)",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Funkübertragungsstelle Weimar 7"
      ],
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 29,
      "elevationMeters": 478,
      "structureType": "Stein (Anlage)",
      "owner": "Deutsche Funkturm",
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Weimar (Ettersberg) befindet sich auf dem Großen Ettersberg nördlich von Weimar, in der Nähe des ehemaligen KZ Buchenwald. Neben dem Sender Weimar (südlich von der Stadt), befindet sich dieser ebenfalls…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Sendeanlage_Weimar_%28Ettersberg%29.JPG/500px-Sendeanlage_Weimar_%28Ettersberg%29.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2269980",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-fr-sender-allouis",
    "countryCode": "FR",
    "continent": "Europe",
    "region": "Allouis",
    "originalName": "Sender Allouis",
    "englishName": "Allouis longwave transmitter",
    "localizedNames": {
      "en": "Allouis longwave transmitter",
      "de": "Sender Allouis"
    },
    "locality": "Allouis",
    "lat": 47.1736,
    "lng": 2.20457,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Allouis",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen",
      "https://en.wikipedia.org/wiki/Allouis_longwave_transmitter"
    ],
    "details": {
      "formerNames": [
        "Émetteur d'Allouis"
      ],
      "facilityType": "shortwave-transmitter",
      "elevationMeters": 354,
      "structureType": "Anlage",
      "owner": "TDF",
      "yearBuilt": 1939,
      "operatingStatus": "inactive",
      "facilityDescription": "Der Sender Allouis bei Allouis (Département Cher) war seit 1939 bis Ende 2016 der zentrale Rundfunksender für Lang- und Kurzwelle des französischen Rundfunks. Seit 2017 dient er nur noch als Zeitzeichensender.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Emetteur-allouis3.jpg/500px-Emetteur-allouis3.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q3588193",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-fr-sendeturm-brest-roc-tredudon",
    "countryCode": "FR",
    "continent": "Europe",
    "region": "Plounéour-Ménez",
    "originalName": "Sendeturm Brest-Roc Trédudon",
    "englishName": "Émetteur de Roc'h Trédudon",
    "localizedNames": {
      "en": "Émetteur de Roc'h Trédudon",
      "de": "Sendeturm Brest-Roc Trédudon"
    },
    "locality": "Plounéour-Ménez",
    "lat": 48.413528,
    "lng": -3.889722,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sendeturm_Brest-Roc_Tr%C3%A9dudon",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "owner": "TDF Group",
      "operatingStatus": "active",
      "facilityDescription": "Der Sendeturm Brest-Roc Trédudon ist ein 220 Meter hoher Sendeturm auf dem Roc Trédudon bei Brest in Frankreich, der aus einem freistehenden Stahlfachwerkunterbau mit Richtfunkantennen besteht, auf dem ein…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Roc%27h_Tr%C3%A9dudon%2C_%C3%A9metteur.jpg/500px-Roc%27h_Tr%C3%A9dudon%2C_%C3%A9metteur.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270747",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-fr-mittelwellensender-selestat",
    "countryCode": "FR",
    "continent": "Europe",
    "region": "FR",
    "originalName": "Mittelwellensender Sélestat",
    "englishName": "Mittelwellensender Sélestat",
    "localizedNames": {
      "de": "Mittelwellensender Sélestat"
    },
    "lat": 48.251297,
    "lng": 7.424308,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Mittelwellensender_S%C3%A9lestat",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "operatingStatus": "historical",
      "facilityDescription": "Der Mittelwellensender Sélestat war eine Sendeeinrichtung des französischen Rundfunks südlich von Sélestat. Die 300-kW-Anlage diente bis 1996 zur Verbreitung von France Inter und bis zum 1.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Mittelwellensender_S%C3%A9lestat.jpg/500px-Mittelwellensender_S%C3%A9lestat.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q21950788",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-ie-radio-athlone",
    "countryCode": "IE",
    "continent": "Europe",
    "region": "IE",
    "originalName": "Radio Athlone",
    "englishName": "Athlone transmitting station",
    "localizedNames": {
      "en": "Athlone transmitting station",
      "de": "Radio Athlone"
    },
    "locality": "Athlone",
    "lat": 53,
    "lng": 7,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Radio_Athlone",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Athlone transmitting station",
        "RTÉ 2FM"
      ],
      "facilityType": "mediumwave-transmitter",
      "structureType": "Anlage",
      "yearDecommissioned": 2004,
      "operatingStatus": "historical",
      "facilityDescription": "Radio Athlone (irisch: Raidió Átha Luain, ursprünglich: 2RN) war ein irischer Rundfunksender in der Nähe von Athlone im Zentrum Irlands.",
      "wikidataId": "Q111944860",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-ie-sender-clarkstown",
    "countryCode": "IE",
    "continent": "Europe",
    "region": "IE",
    "originalName": "Sender Clarkstown",
    "englishName": "Clarkstown radio transmitter",
    "localizedNames": {
      "en": "Clarkstown radio transmitter",
      "de": "Sendeanlage Clarkstown"
    },
    "locality": "Clarkstown bei Summerhill",
    "lat": 53.462649,
    "lng": -6.677589,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Clarkstown",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "longwave-transmitter",
      "structureHeightMeters": 248,
      "elevationMeters": 102,
      "structureType": "Stahl (Mast)",
      "yearBuilt": 1988,
      "yearOperational": 1989,
      "yearDecommissioned": 2023,
      "operatingStatus": "historical",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/03-Clarkestown_mast_2007-09-06.JPG/500px-03-Clarkestown_mast_2007-09-06.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q5127669",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-is-sender-ei-ar",
    "countryCode": "IS",
    "continent": "Europe",
    "region": "Egilsstaðir",
    "originalName": "Sender Eiðar",
    "englishName": "Eiðar longwave transmitter",
    "localizedNames": {
      "en": "Eiðar longwave transmitter",
      "de": "Sendemast Eiðar"
    },
    "locality": "Egilsstaðir",
    "lat": 65.373001,
    "lng": -14.340879,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Ei%C3%B0ar",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 221,
      "operatingStatus": "historical",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/RelaystationEi%C3%B0ar.jpg/500px-RelaystationEi%C3%B0ar.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270024",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-is-sender-gufuskalar",
    "countryCode": "IS",
    "continent": "Europe",
    "region": "Hellissandur",
    "originalName": "Sender Gufuskálar",
    "englishName": "Longwave radio mast Hellissandur",
    "localizedNames": {
      "en": "Longwave radio mast Hellissandur",
      "de": "Sendemast Gufuskálar"
    },
    "locality": "Hellissandur",
    "lat": 64.907322,
    "lng": -23.922417,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Gufusk%C3%A1lar",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "longwave-transmitter",
      "structureHeightMeters": 412,
      "structureType": "Stahl (Mast)",
      "owner": "Ríkisútvarpið",
      "yearBuilt": 1963,
      "yearOperational": 1963,
      "yearDecommissioned": 2024,
      "operatingStatus": "historical",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Langbylgjust%C3%B6%C3%B0in_%C3%A1_Gufusk%C3%A1lum_0760.jpg/500px-Langbylgjust%C3%B6%C3%B0in_%C3%A1_Gufusk%C3%A1lum_0760.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1938498",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-it-sender-santa-palomba",
    "countryCode": "IT",
    "continent": "Europe",
    "region": "Santa Palomba",
    "originalName": "Sender Santa Palomba",
    "englishName": "Santa Palomba transmitter",
    "localizedNames": {
      "en": "Santa Palomba transmitter",
      "de": "Santa Palomba"
    },
    "locality": "Santa Palomba",
    "lat": 41.703611,
    "lng": 12.580556,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Santa_Palomba",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 131,
      "structureType": "Anlage",
      "owner": "Raiway",
      "yearDecommissioned": 2012,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Santa Palomba ist eine stillgelegte Sendeanlage für Rundfunk, die sich in der Ortschaft Santa Palomba befand.",
      "wikidataId": "Q731976",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-lu-sender-hosingen",
    "countryCode": "LU",
    "continent": "Europe",
    "region": "Parc Hosingen",
    "originalName": "Sender Hosingen",
    "englishName": "FM- and TV-mast Hosingen",
    "localizedNames": {
      "en": "FM- and TV-mast Hosingen",
      "de": "Sender Hosingen"
    },
    "locality": "Parc Hosingen",
    "lat": 50.020731,
    "lng": 6.104819,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hosingen",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "radio-mast",
      "structureHeightMeters": 300,
      "elevationMeters": 506,
      "structureType": "Stahl (Mast)",
      "owner": "Broadcasting Center Europe",
      "yearBuilt": 1970,
      "yearOperational": 1970,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Hosingen ist eine Sendeanlage des Broadcasting Center Europe, einer Tochtergesellschaft der RTL Group für UKW. Die Sendeanlage besteht aus einem 300 Meter hohen Stahlrohrmast mit 2 Meter Durchmesser. Es…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Sender_Housen_1_BRW.jpg/500px-Sender_Housen_1_BRW.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q942597",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-lu-sender-junglinster",
    "countryCode": "LU",
    "continent": "Europe",
    "region": "LU",
    "originalName": "Sender Junglinster",
    "englishName": "Junglinster Longwave Transmitter",
    "localizedNames": {
      "en": "Junglinster Longwave Transmitter",
      "de": "Sender Junglinster"
    },
    "locality": "Junglinster",
    "lat": 49.718469,
    "lng": 6.261129,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Junglinster",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "structureHeightMeters": 217,
      "elevationMeters": 356,
      "structureType": "Stahl (Sender)",
      "owner": "Broadcasting Center Europe (BCE)",
      "yearBuilt": 1954,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Junglinster ist eine weitgehend außer Betrieb befindliche Sendeanlage der RTL-Tochter Broadcasting Center Europe (BCE) in Luxemburg, der für die Ausstrahlung im Kurzwellen- und Langwellenrundfunk diente.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Junglinster_Transmitter%2C_Luxembourg.JPG/500px-Junglinster_Transmitter%2C_Luxembourg.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q3246726",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-lu-sender-beidweiler",
    "countryCode": "LU",
    "continent": "Europe",
    "region": "Junglinster",
    "originalName": "Sender Beidweiler",
    "englishName": "Beidweiler Longwave Transmitter",
    "localizedNames": {
      "en": "Beidweiler Longwave Transmitter",
      "de": "Sender Beidweiler"
    },
    "locality": "Beidweiler (Junglinster)",
    "lat": 49.73,
    "lng": 6.32,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Beidweiler",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 272,
      "structureType": "Anlage",
      "owner": "Broadcasting Center Europe",
      "yearDecommissioned": 2023,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Beidweiler war ein Langwellensender des Broadcasting Center Europe, einer Tochtergesellschaft der RTL Group. Mit ihm wurde bis zum 2.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Beidweiler_Sender.jpg/500px-Beidweiler_Sender.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q3246704",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-lu-sender-dudelingen",
    "countryCode": "LU",
    "continent": "Europe",
    "region": "Dudelange",
    "originalName": "Sender Düdelingen",
    "englishName": "Dudelange Radio Tower",
    "localizedNames": {
      "en": "Dudelange Radio Tower",
      "de": "Sender Düdelingen"
    },
    "locality": "Düdelingen",
    "lat": 49.463395,
    "lng": 6.095921,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_D%C3%BCdelingen",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 285,
      "elevationMeters": 418,
      "structureType": "Stahl (Turm)",
      "owner": "Broadcasting Center Europe",
      "yearBuilt": 1956,
      "yearOperational": 1957,
      "operatingStatus": "active",
      "facilityDescription": "Der Sendeturm Düdelingen (nach dem offiziellen Namen der Stadt auch als Sender Dudelange bezeichnet) ist ein 285 Meter hoher freistehender Stahlfachwerkturm zur Verbreitung von Fernseh- und UKW-Hörfunkprogrammen auf…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Sendemast_vun_Diddeleng.jpg/500px-Sendemast_vun_Diddeleng.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q250541",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-mk-sender-ovce-pole",
    "countryCode": "MK",
    "continent": "Europe",
    "region": "North Macedonia",
    "originalName": "Sender Ovče Pole",
    "englishName": "Sender Ovče Pole",
    "localizedNames": {
      "de": "Sender Ovce Pole"
    },
    "locality": "Lozovo",
    "lat": 41.78324,
    "lng": 21.890336,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Ov%C4%8De_Pole",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "mediumwave-transmitter",
      "structureHeightMeters": 185.4,
      "elevationMeters": 290,
      "structureType": "Stahl (Turm)",
      "owner": "Makedonska Radiodifuzija",
      "yearBuilt": 1970,
      "yearOperational": 1970,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Zalez_vo_Ov%C4%8De_Pole_na_11_juli_2010_%282%29.JPG/500px-Zalez_vo_Ov%C4%8De_Pole_na_11_juli_2010_%282%29.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270493",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-mt-sendeanlage-cyclops",
    "countryCode": "MT",
    "continent": "Europe",
    "region": "Marsaxlokk",
    "originalName": "Sendeanlage Cyclops",
    "englishName": "Delimara Transmitter",
    "localizedNames": {
      "en": "Delimara Transmitter",
      "de": "Sender Cyclops"
    },
    "locality": "Marsaxlokk",
    "lat": 35.841056,
    "lng": 14.569861,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Cyclops",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Relaisstation Cyclops"
      ],
      "facilityType": "historical-transmitter",
      "structureType": "Anlage",
      "owner": "Deutsche Welle",
      "yearDecommissioned": 1996,
      "operatingStatus": "historical",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Malta%2C_Sender_Cyclops%2C_1996-01-30.jpg/500px-Malta%2C_Sender_Cyclops%2C_1996-01-30.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q684906",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-mc-sender-roumoules",
    "countryCode": "MC",
    "continent": "Europe",
    "region": "MC",
    "originalName": "Sender Roumoules",
    "englishName": "Roumoules radio transmitter",
    "localizedNames": {
      "en": "Roumoules radio transmitter",
      "de": "Sender Roumoules"
    },
    "lat": 43.7911,
    "lng": 6.1559,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Roumoules",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "longwave-transmitter",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Roumoules ist eine Sendeanlage für die Sendung im Lang- und Mittelwellenbereich von Radio Monte Carlo nahe Roumoules in Frankreich. Die dort installierten Sender gehören zu den leistungsfähigsten in der…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Sender_Roumoules_in_der_Provence.jpg/500px-Sender_Roumoules_in_der_Provence.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270572",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-nl-sender-eys",
    "countryCode": "NL",
    "continent": "Europe",
    "region": "Gulpen-Wittem",
    "originalName": "Sender Eys",
    "englishName": "Zendmast Eys",
    "localizedNames": {
      "en": "Zendmast Eys",
      "de": "Sender Eys"
    },
    "address": "Eyserbosweg 27",
    "locality": "Gulpen-Wittem-Eys",
    "lat": 50.832,
    "lng": 5.925755,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Eys",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 94,
      "elevationMeters": 190,
      "structureType": "Stahl (Mast)",
      "owner": "Cellnex Telecom seit 2007",
      "yearBuilt": 1972,
      "yearOperational": 1972,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Eys ist die höchstgelegene Sendeanlage der Niederlande. Sie befindet sich auf einer Anhöhe nördlich der Ortschaft Eys in der niederländischen Provinz Limburg.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Eyserheide-Zendmast_Eys_%282%29.jpg/500px-Eyserheide-Zendmast_Eys_%282%29.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q109659719",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-nl-mittelwellensender-flevoland",
    "countryCode": "NL",
    "continent": "Europe",
    "region": "NL",
    "originalName": "Mittelwellensender Flevoland",
    "englishName": "Mediumwave transmitter Flevoland",
    "localizedNames": {
      "en": "Mediumwave transmitter Flevoland",
      "de": "Flevoland (Sendeanlage)"
    },
    "lat": 52.375,
    "lng": 5.416944,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Mittelwellensender_Flevoland",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "operatingStatus": "historical",
      "facilityDescription": "Der Mittelwellensender Flevoland wurde von KPN Broadcast Services betrieben. Die Anlage lag in der Nähe von Zeewolde und sendete auf den Frequenzen und Mittelwelle mit einer Leistung von 400 Kilowatt Am 9.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Flevo_shortwave_IMG_0523.jpg/500px-Flevo_shortwave_IMG_0523.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1428237",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-nl-kurzwellensender-flevo",
    "countryCode": "NL",
    "continent": "Europe",
    "region": "Zeewolde",
    "originalName": "Kurzwellensender Flevo",
    "englishName": "Kortegolfzendstation Flevo",
    "localizedNames": {
      "en": "Kortegolfzendstation Flevo",
      "de": "Kurzwellensender Flevo"
    },
    "locality": "Zeewolde",
    "lat": 52.362,
    "lng": 5.4556,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Kurzwellensender_Flevo",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureType": "Anlage",
      "owner": "Niederländisches Verteidigungsministerium",
      "yearDecommissioned": 2011,
      "operatingStatus": "historical",
      "facilityDescription": "Der Kurzwellensender Flevo lag in der Nähe von Zeewolde und sendete von 1985 bis 2007 für Radio Nederland Wereldomroep auf Kurzwelle. Als Antennenanlage sind 17 HRS-Richtantennen vorhanden.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Flevo_shortwave_IMG_0603.jpg/500px-Flevo_shortwave_IMG_0603.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q15548025",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-nl-sender-huizen",
    "countryCode": "NL",
    "continent": "Europe",
    "region": "NL",
    "originalName": "Sender Huizen",
    "englishName": "Huizen transmitter",
    "localizedNames": {
      "en": "Huizen transmitter",
      "de": "Sender Huizen"
    },
    "locality": "Huizen",
    "lat": 52.287512,
    "lng": 5.242329,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Huizen",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureType": "Anlage",
      "yearBuilt": 1930,
      "yearDecommissioned": 1940,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Huizen war eine Sendeanlage für Kurzwelle in Huizen in den Niederlanden.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Phohizenders-replica.jpg/500px-Phohizenders-replica.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q977809",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-nl-sender-hulsberg",
    "countryCode": "NL",
    "continent": "Europe",
    "region": "Valkenburg aan de Geul",
    "originalName": "Sender Hulsberg",
    "englishName": "Zendmast Emmaberg",
    "localizedNames": {
      "en": "Zendmast Emmaberg",
      "de": "Sender Hulsberg"
    },
    "locality": "Valkenburg aan de Geul-Emmaberg",
    "lat": 50.875068,
    "lng": 5.846606,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Hulsberg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 100.9,
      "elevationMeters": 129,
      "structureType": "Stahl (Mast)",
      "yearBuilt": 1950,
      "yearOperational": 1954,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Hulsberg ist eine Sendeanlage in der Provinz Limburg in den Niederlanden. Zwar ist der Sender nach der nahegelegenen Ortschaft Hulsberg benannt, er befindet sich aber in der Ortslage Emmaberg, die sich auf…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Emmaberg.jpg/500px-Emmaberg.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q105076520",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-nl-sender-lopik",
    "countryCode": "NL",
    "continent": "Europe",
    "region": "Lopik",
    "originalName": "Sender Lopik",
    "englishName": "Mediumwave transmitter Lopik",
    "localizedNames": {
      "en": "Mediumwave transmitter Lopik",
      "de": "Sender Lopik"
    },
    "address": "Biezendijk 3-B, 3412 KB Lopikerkapel",
    "locality": "Lopik-Beluister",
    "lat": 52.000556,
    "lng": 5.045,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Lopik",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 196,
      "structureType": "Stahl (Mast)",
      "owner": "KPN Broadcast Services",
      "yearBuilt": 1938,
      "yearOperational": 1940,
      "yearDecommissioned": 2015,
      "operatingStatus": "historical",
      "facilityDescription": "Der Mittelwellensender Lopik war einer der ältesten Sendeeinrichtungen für Mittelwellenrundfunk in den Niederlanden. Er strahlte sein nachts in ganz Europa leicht empfangbares Programm mit einer Leistung von 120 kW…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Middengolfzender.Lopik.jpg/500px-Middengolfzender.Lopik.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1940478",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-nl-fernsehturm-roermond",
    "countryCode": "NL",
    "continent": "Europe",
    "region": "Roermond",
    "originalName": "Fernsehturm Roermond",
    "englishName": "Roermond TV tower",
    "localizedNames": {
      "en": "Roermond TV tower",
      "de": "Fernsehturm Roermond"
    },
    "address": "Op de Meuleberg",
    "locality": "Roermond",
    "lat": 51.183937,
    "lng": 5.975646,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernsehturm_Roermond",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 197.7,
      "elevationMeters": 23,
      "antennaType": "Juni 2008",
      "structureType": "Beton/Stahlbeton (Fernseh)",
      "owner": "KPN",
      "yearBuilt": 1957,
      "yearOperational": 1957,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernsehturm Roermond (niederländisch Televisietoren Roermond) ist ein 197,69 Meter hoher Fernsehturm aus Stahlbeton in Roermond in den Niederlanden.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Zendmast_Roermond-6701.jpg/500px-Zendmast_Roermond-6701.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407321",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-nl-sendeturm-smilde",
    "countryCode": "NL",
    "continent": "Europe",
    "region": "Hoogersmilde",
    "originalName": "Sendeturm Smilde",
    "englishName": "Zendstation Smilde",
    "localizedNames": {
      "en": "Zendstation Smilde",
      "zhCN": "斯米尔德转播塔",
      "zhTW": "斯米爾德轉播塔",
      "de": "Sendeturm Smilde"
    },
    "locality": "Midden-Drenthe-Hoogersmilde",
    "lat": 52.902794,
    "lng": 6.403537,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sendeturm_Smilde",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen",
      "https://en.wikipedia.org/wiki/Zendstation_Smilde"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 303.5,
      "elevationMeters": 16,
      "structureType": "Beton/Stahl/Stahlbeton (Turm)",
      "owner": "NOVEC BV (Nederlandse Opstelpunten voor Ethercommunicatie)",
      "yearBuilt": 1958,
      "yearOperational": 1958,
      "operatingStatus": "active",
      "facilityDescription": "Der Sendeturm Smilde ist ein 303,5 Meter hoher Hybridturm des niederländischen Rundfunks für UKW und TV, der 1958 in der Nähe von Smilde fertiggestellt wurde.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Zendstation_Smilde%2C_juni_2012.jpg/500px-Zendstation_Smilde%2C_juni_2012.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q250729",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-nl-sendeturm-wormer",
    "countryCode": "NL",
    "continent": "Europe",
    "region": "Zaanstad",
    "originalName": "Sendeturm Wormer",
    "englishName": "Sendeturm Wormer",
    "localizedNames": {
      "de": "Fernsehturm Wormer"
    },
    "locality": "Wormerland-Wormer",
    "lat": 52.497901,
    "lng": 4.796139,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sendeturm_Wormer",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 144,
      "structureType": "Beton/Stahl/Stahlbeton/Glas (Turm)",
      "owner": "Alticom, NOVEC",
      "yearBuilt": 1970,
      "yearOperational": 1970,
      "operatingStatus": "active",
      "facilityDescription": "Der Sendeturm Wormer ist das höchste Bauwerk in der Region Zaanstreek in der niederländischen Provinz Noord-Holland. Der Sendeturm im Ortsteil Wormer der Gemeinde Wormerland ist einschließlich des Sendemastes 144…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Wormer_pano.JPG/500px-Wormer_pano.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2913863",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-nl-gerbrandytoren",
    "countryCode": "NL",
    "continent": "Europe",
    "region": "IJsselstein",
    "originalName": "Gerbrandytoren",
    "englishName": "Gerbrandy Tower",
    "localizedNames": {
      "en": "Gerbrandy Tower",
      "ja": "ゲルブランディ・タワー",
      "zhCN": "海布兰迪塔",
      "zhTW": "海布蘭迪塔",
      "de": "Gerbrandytoren"
    },
    "address": "Hogebiezendijk 21, 3401 RS IJsselstein",
    "locality": "IJsselstein",
    "lat": 52.010046,
    "lng": 5.05355,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Gerbrandytoren",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen",
      "https://en.wikipedia.org/wiki/Gerbrandy_Tower"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 372,
      "antennaType": "2. August 2007",
      "structureType": "Beton/Stahl/Stahlbeton (Turm)",
      "owner": "Alticom",
      "yearBuilt": 1961,
      "operatingStatus": "active",
      "facilityDescription": "Der Gerbrandytoren ist das höchste Bauwerk der Niederlande. Der Turm steht zwischen Lopik und IJsselstein (in der Nähe von Utrecht) und ist als Hybridturm ausgeführt: Er besteht aus einem 100 Meter hohen…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/20131110_Gerbrandytoren.jpg/500px-20131110_Gerbrandytoren.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q778390",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-at-sender-rauchkofel",
    "countryCode": "AT",
    "continent": "Europe",
    "region": "Amlach",
    "originalName": "Sender Rauchkofel",
    "englishName": "Sender Rauchkofel",
    "localizedNames": {
      "de": "Sender Rauchkofel"
    },
    "locality": "Berg Rauchkofel bei Lienz",
    "lat": 46.799167,
    "lng": 12.783056,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Rauchkofel",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "LIENZ 1"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 55,
      "elevationMeters": 1905,
      "structureType": "Stahl (Turm)",
      "owner": "Österreichische Rundfunksender GmbH",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Rauchkofel der Österreichischen Rundfunksender GmbH befindet sich auf dem 1.910 Meter hohen Rauchkofel südlich der Stadt Lienz. Der 55 Meter hohe freistehende Stahlfachwerkturm ist der wichtigste Sender…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Blick_auf_Rauchkofel_Lienz_Osttirol.JPG/500px-Blick_auf_Rauchkofel_Lienz_Osttirol.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q15992149",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-pl-sender-raszyn",
    "countryCode": "PL",
    "continent": "Europe",
    "region": "Łazy",
    "originalName": "Sender Raszyn",
    "englishName": "Raszyn radio transmitter",
    "localizedNames": {
      "en": "Raszyn radio transmitter",
      "ja": "Raszyn長波送信機",
      "de": "Sender Raszyn"
    },
    "locality": "Łazy",
    "lat": 52.072778,
    "lng": 20.883056,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Raszyn",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen",
      "https://en.wikipedia.org/wiki/Raszyn_radio_transmitter"
    ],
    "details": {
      "facilityType": "longwave-transmitter",
      "structureHeightMeters": 335,
      "owner": "Emitel",
      "yearBuilt": 1949,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Raszyn ist ein Grundnetzsender für UKW-Hörfunk, digitales Fernsehen und ehemals Langwelle in der Nähe des zur Gmina Lesznowola gehörenden Dorfs Łazy in Polen.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Raszyn_Radio_Mast18092015.JPG/500px-Raszyn_Radio_Mast18092015.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q489426",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-pl-sendemast-konstantynow",
    "countryCode": "PL",
    "continent": "Europe",
    "region": "Gmina Gąbin",
    "originalName": "Sendemast Konstantynów",
    "englishName": "Warsaw radio mast",
    "localizedNames": {
      "ko": "바르샤바 라디오탑",
      "en": "Warsaw radio mast",
      "ja": "ワルシャワラジオ塔",
      "zhCN": "华沙电台广播塔",
      "zhTW": "華沙電台廣播塔",
      "de": "Sendemast Konstantynów"
    },
    "locality": "Gmina Gąbin",
    "lat": 52.367706,
    "lng": 19.802425,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sendemast_Konstantyn%C3%B3w",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen",
      "https://en.wikipedia.org/wiki/Warsaw_radio_mast"
    ],
    "details": {
      "facilityType": "longwave-transmitter",
      "structureHeightMeters": 646.4,
      "yearBuilt": 1974,
      "yearDecommissioned": 1991,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sendemast Konstantynów (auch Radio-Warschau-Mast) war ein 1974 errichteter Sendemast in Konstantynów, Gemeinde Gąbin (Polen). Er galt bis zu seinem Einsturz 1991 mit einer Höhe von 646,38 m als das höchste…",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/6/61/Warsaw_radio_mast_in_Konstantynow.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "officialWebsite": "http://www.rcnkonstantynow.pl",
      "wikidataId": "Q1121720",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-pl-sender-solec-kujawski",
    "countryCode": "PL",
    "continent": "Europe",
    "region": "Gmina Solec Kujawski",
    "originalName": "Sender Solec Kujawski",
    "englishName": "Solec Kujawski radio transmitter",
    "localizedNames": {
      "en": "Solec Kujawski radio transmitter",
      "de": "Sender Solec Kujawski"
    },
    "locality": "Gmina Solec Kujawski",
    "lat": 53.022778,
    "lng": 18.261111,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Solec_Kujawski",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen",
      "https://en.wikipedia.org/wiki/Solec_Kujawski_radio_transmitter"
    ],
    "details": {
      "facilityType": "longwave-transmitter",
      "structureHeightMeters": 330,
      "elevationMeters": 64,
      "owner": "Polskie Radio",
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Solec-Kujawski-longwave-antenna-330m.jpg/500px-Solec-Kujawski-longwave-antenna-330m.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q489418",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-pl-sender-gleiwitz",
    "countryCode": "PL",
    "continent": "Europe",
    "region": "Gliwice",
    "originalName": "Sender Gleiwitz",
    "englishName": "Gliwice Radio Tower",
    "localizedNames": {
      "ko": "글리비체 무선국",
      "en": "Gliwice Radio Tower",
      "ja": "グリヴィツェラジオ塔",
      "zhTW": "格利維採無線電塔",
      "de": "Sender Gleiwitz"
    },
    "locality": "Gliwice-Szobiszowice",
    "lat": 50.31334,
    "lng": 18.68876,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Gleiwitz",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "fm-broadcast-transmitter",
      "structureHeightMeters": 112,
      "antennaHeightMeters": 40.4,
      "structureType": "Holz (Turm)",
      "owner": "Stadt Gliwice",
      "yearBuilt": 1934,
      "yearOperational": 1935,
      "operatingStatus": "inactive",
      "facilityDescription": "Der Sender Gleiwitz (poln. Radiostacja Gliwicka) ist ein ehemaliger Rundfunksender in Gleiwitz-Petersdorf (polnisch Gliwice-Szobiszowice) in der polnischen Woiwodschaft Schlesien.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Radiostacja-gliwicka-2012.jpg/500px-Radiostacja-gliwicka-2012.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q597596",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-pl-sender-przebedowo",
    "countryCode": "PL",
    "continent": "Europe",
    "region": "Gmina Murowana Goślina",
    "originalName": "Sender Przebędowo",
    "englishName": "Przebędowo transmitter",
    "localizedNames": {
      "en": "Przebędowo transmitter",
      "de": "Sender Przebędowo"
    },
    "locality": "Gmina Murowana Goślina",
    "lat": 52.5958,
    "lng": 16.9889,
    "coordinateAccuracy": "exact",
    "coordinateSource": "Wikidata (P625)",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Przeb%C4%99dowo",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 195,
      "yearBuilt": 1959,
      "yearDecommissioned": 1999,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Przebędowo (Polnisch: RON Przebędowo, auch RON Trojanowo) war die Mittelwellensendeeinrichtung des Senders Posen in Polen und befand sich nordwestlich von Przebędowo bei, ca. 15 Kilometer nördlich von Poznań.",
      "wikidataId": "Q2270528",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-pl-langwellensender-radom",
    "countryCode": "PL",
    "continent": "Europe",
    "region": "Radom",
    "originalName": "Langwellensender Radom",
    "englishName": "Radom longwave transmitter",
    "localizedNames": {
      "en": "Radom longwave transmitter",
      "de": "Langwellensender Radom"
    },
    "locality": "Radom",
    "lat": 51.408603,
    "lng": 21.118475,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Langwellensender_Radom",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "(pol.) Radiofoniczny Ośrodek Nadawczy Radom"
      ],
      "facilityType": "longwave-transmitter",
      "structureHeightMeters": 150,
      "structureType": "Anlage",
      "owner": "Emitel S.A.",
      "operatingStatus": "active",
      "facilityDescription": "Der Langwellensender Radom war eine Sendeanlage für kommerziellen Langwellenrundfunk westlich von Radom in Polen. Der Standort wird heute zur Ausstrahlung von UKW-Rundfunk und Fernsehen genutzt.",
      "wikidataId": "Q1805459",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-pl-sendemast-krynice",
    "countryCode": "PL",
    "continent": "Europe",
    "region": "Krynice, Podlaskie Voivodeship",
    "originalName": "Sendemast Krynice",
    "englishName": "RTCN Białystok",
    "localizedNames": {
      "en": "RTCN Białystok",
      "de": "Sendemast Krynice"
    },
    "locality": "Krynice, Podlaskie Voivodeship",
    "lat": 53.231111,
    "lng": 23.026111,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sendemast_Krynice",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 331,
      "elevationMeters": 186,
      "owner": "Emitel",
      "yearBuilt": 1996,
      "operatingStatus": "active",
      "facilityDescription": "Der Sendemast Krynice koło Białegostoku ist ein 331 Meter hoher, abgespannter Sendemast für die Verbreitung von UKW- und Fernsehprogrammen. Die 1996 errichtete Stahlfachwerkkonstruktion ist nach dem Dorf Krynice bei…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Poland_adm_location_map.svg/500px-Poland_adm_location_map.svg.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1444585",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-ro-langwellensender-bod-auch-sender-brasov",
    "countryCode": "RO",
    "continent": "Europe",
    "region": "Bod",
    "originalName": "Langwellensender Bod, auch Sender Brașov",
    "englishName": "Bod Transmitter",
    "localizedNames": {
      "en": "Bod Transmitter",
      "de": "Sender Bod"
    },
    "locality": "Bod",
    "lat": 45,
    "lng": 25,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Bod",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen",
      "https://en.wikipedia.org/wiki/Bod_Transmitter"
    ],
    "details": {
      "formerNames": [
        "Stația de emisie de la Bod"
      ],
      "facilityType": "longwave-transmitter",
      "structureType": "Anlage",
      "yearBuilt": 1934,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Brenndorf_01.jpg/500px-Brenndorf_01.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q981143",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-se-motala",
    "countryCode": "SE",
    "continent": "Europe",
    "region": "Motala Municipality",
    "originalName": "Motala",
    "englishName": "Motala",
    "localizedNames": {
      "ko": "모탈라",
      "en": "Motala",
      "ja": "モータラ市",
      "zhTW": "穆塔拉",
      "de": "Motala"
    },
    "locality": "Motala Municipality",
    "lat": 58.536111,
    "lng": 15.034722,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Motala",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "longwave-transmitter",
      "structureHeightMeters": 89,
      "elevationMeters": 89,
      "yearBuilt": 1288,
      "operatingStatus": "inactive",
      "facilityDescription": "Motala ist eine Stadt in der schwedischen Provinz Östergötlands län und der historischen Provinz Östergötland. Sie ist Hauptort der gleichnamigen Gemeinde.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Sweden_%C3%96sterg%C3%B6tland_location_map.svg/500px-Sweden_%C3%96sterg%C3%B6tland_location_map.svg.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "https://start.motala.se/",
      "wikidataId": "Q54357",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-se-langwellensender-orlunda",
    "countryCode": "SE",
    "continent": "Europe",
    "region": "Vadstena Municipality",
    "originalName": "Langwellensender Orlunda",
    "englishName": "Orlunda radio transmitter",
    "localizedNames": {
      "en": "Orlunda radio transmitter",
      "de": "Langwellensender Orlunda"
    },
    "locality": "Vadstena Municipality",
    "lat": 58.426842,
    "lng": 14.977369,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Langwellensender_Orlunda",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "yearBuilt": 1961,
      "yearDecommissioned": 1991,
      "operatingStatus": "historical",
      "facilityDescription": "In der Nähe von Orlunda bei Motala in Schweden betrieb der Schwedische Rundfunk von 1962 bis 1991 den Langwellensender Orlunda, der eine Anordnung bestehend aus einem 250 m hohen Zentralmast und fünf im Kreis…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Orlunda_LW_transmitter_Motala_Sweden_001.JPG/500px-Orlunda_LW_transmitter_Motala_Sweden_001.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q388143",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-se-langstwellensender-grimeton",
    "countryCode": "SE",
    "continent": "Europe",
    "region": "Varberg Municipality",
    "originalName": "Längstwellensender Grimeton",
    "englishName": "Grimeton Radio Station",
    "localizedNames": {
      "ko": "바르베리 무선 방송국",
      "en": "Grimeton Radio Station",
      "ja": "ヴァールベリの無線局",
      "zhCN": "瓦尔贝里广播电台",
      "zhTW": "瓦爾貝里廣播電台",
      "de": "Längstwellensender Grimeton"
    },
    "locality": "Varberg-Grimeton",
    "lat": 57.106,
    "lng": 12.391,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/L%C3%A4ngstwellensender_Grimeton",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen",
      "https://en.wikipedia.org/wiki/Grimeton_Radio_Station"
    ],
    "details": {
      "formerNames": [
        "SAQ"
      ],
      "facilityType": "shortwave-transmitter",
      "elevationMeters": 36,
      "structureType": "Anlage",
      "owner": "Stiftelsen Världsarvet Grimeton",
      "yearDecommissioned": 1995,
      "operatingStatus": "historical",
      "facilityDescription": "Der Längstwellensender Grimeton, Rufzeichen SAQ, ist eine Sendeanlage für Längstwellen bei Grimeton, Gemeinde Varberg, in Schweden.",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/8/8e/Grimetonmasterna.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "officialWebsite": "http://www.alexander.n.se",
      "wikidataId": "Q920206",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-se-sender-nacka",
    "countryCode": "SE",
    "continent": "Europe",
    "region": "Nacka Municipality",
    "originalName": "Sender Nacka",
    "englishName": "Nackasändaren",
    "localizedNames": {
      "en": "Nackasändaren",
      "de": "Sender Nacka"
    },
    "locality": "Nacka Municipality",
    "lat": 59.296111,
    "lng": 18.175833,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Nacka",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "operator": "Teracom",
      "yearBuilt": 1956,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Nacka ist eine Rundfunksendeeinrichtung im Großraum Stockholm, die seit 1956 besteht. Vom Rundfunksender Nacka wurde 1956 das erste Fernsehprogramm in Schweden abgestrahlt.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Nackamasterna2.jpg/500px-Nackamasterna2.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1549630",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-ch-landessender-beromunster",
    "countryCode": "CH",
    "continent": "Europe",
    "region": "Beromünster",
    "originalName": "Landessender Beromünster",
    "englishName": "Landessender Beromünster",
    "localizedNames": {
      "en": "Landessender Beromünster",
      "de": "Landessender Beromünster"
    },
    "address": "Blosenberg",
    "locality": "Gunzwil (Beromünster)",
    "lat": 47.189597,
    "lng": 8.175467,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Landessender_Berom%C3%BCnster",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 798,
      "structureType": "Anlage",
      "yearDecommissioned": 2008,
      "operatingStatus": "historical",
      "facilityDescription": "Der Landessender Beromünster war eine Sendeanlage für den deutschsprachigen Mittelwellenrundfunk in der Schweiz; daneben gab es Landessender in Sottens (französisch) und Monte Ceneri (italienisch). Er erlangte…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Berom%C3%BCnster_-_Blosenbergturm1.jpg/500px-Berom%C3%BCnster_-_Blosenbergturm1.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1616331",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-ch-landessender-sottens",
    "countryCode": "CH",
    "continent": "Europe",
    "region": "Jorat-Menthue",
    "originalName": "Landessender Sottens",
    "englishName": "Sottens transmitter",
    "localizedNames": {
      "en": "Sottens transmitter",
      "de": "Landessender Sottens"
    },
    "address": "Route de Peyres-Possens 27, 1062 Sottens",
    "locality": "Sottens (Jorat-Menthue)",
    "lat": 46.656061,
    "lng": 6.729003,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Landessender_Sottens",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 125,
      "elevationMeters": 777,
      "structureType": "Stahl (Turm)",
      "owner": "Gemeinde Jorat-Menthue",
      "yearBuilt": 1931,
      "yearOperational": 1931,
      "yearDecommissioned": 2010,
      "operatingStatus": "historical",
      "facilityDescription": "Der Landessender Sottens (französisch Émetteur de Sottens [emetœʁ də sɔtɑ̃]) wurde zur Verbreitung des französischsprachigen Radioprogramms des Schweizer Radios in der Romandie errichtet. Er war im Zweiten Weltkrieg…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Sottens_1.jpg/500px-Sottens_1.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q683878",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-ch-landessender-monte-ceneri",
    "countryCode": "CH",
    "continent": "Europe",
    "region": "Monteceneri",
    "originalName": "Landessender Monte Ceneri",
    "englishName": "Monte Ceneri transmitter",
    "localizedNames": {
      "en": "Monte Ceneri transmitter",
      "de": "Landessender Monte Ceneri"
    },
    "address": "Via Monte Ceneri, Rivera",
    "locality": "Isone",
    "lat": 46.14,
    "lng": 8.991,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Landessender_Monte_Ceneri",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 245,
      "elevationMeters": 1020,
      "structureType": "Stahl (Mast)",
      "owner": "Swisscom",
      "yearBuilt": 1978,
      "yearOperational": 1978,
      "yearDecommissioned": 2012,
      "operatingStatus": "historical",
      "facilityDescription": "Der Landessender Monte Ceneri war ein mit einer Sendeleistung von 300 kW betriebener Landessender für die italienische Schweiz. Er strahlte bis Ende 2012 das Programm der Stimme Russlands aus.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Sender_Monte_Ceneri.jpg/500px-Sender_Monte_Ceneri.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q683799",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-ch-landessender-sarnen",
    "countryCode": "CH",
    "continent": "Europe",
    "region": "Canton of Obwalden",
    "originalName": "Landessender Sarnen",
    "englishName": "Landessender Sarnen",
    "localizedNames": {
      "de": "Landessender Sarnen"
    },
    "locality": "Sarnen",
    "lat": 46.873651,
    "lng": 8.189085,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Landessender_Sarnen",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 759,
      "structureType": "Anlage",
      "yearDecommissioned": 2013,
      "operatingStatus": "historical",
      "facilityDescription": "Der Landessender Sarnen in Sarnen im Kanton Obwalden war eine Einrichtung des Schweizer Rundfunks zur Verbreitung des ersten Programms des Schweizer Rundfunks im Mittelwellenbereich. Im Unterschied zum Landessender…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Sender_Sarnen.jpg/500px-Sender_Sarnen.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1527083",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-ch-kurzwellensender-schwarzenburg",
    "countryCode": "CH",
    "continent": "Europe",
    "region": "Schwarzenburg",
    "originalName": "Kurzwellensender Schwarzenburg",
    "englishName": "Schwarzenburg short wave radio transmitter",
    "localizedNames": {
      "en": "Schwarzenburg short wave radio transmitter",
      "de": "Kurzwellensender Schwarzenburg"
    },
    "address": "Senderweg 18, 3152 Mamishaus",
    "locality": "Schwarzenburg",
    "lat": 46.816725,
    "lng": 7.374498,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Kurzwellensender_Schwarzenburg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "operatingStatus": "historical",
      "facilityDescription": "Der Kurzwellensender Schwarzenburg war eine Sendeanlage der Schweizer Post-, Telefon- und Telegrafenbetriebe. Der Kurzwellensender der Post-, Telefon- und Telegrafenbetriebe in Schwarzenburg BE sendete von 1939 bis…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Museum_f%C3%BCr_Kommunikation_Bern_HAS20077-01_Kurzwellensender_Schwarzenburg.tif/lossy-page1-500px-Museum_f%C3%BCr_Kommunikation_Bern_HAS20077-01_Kurzwellensender_Schwarzenburg.tif.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q10548281",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-ch-hbg",
    "countryCode": "CH",
    "continent": "Europe",
    "region": "Prangins",
    "originalName": "HBG",
    "englishName": "HBG",
    "localizedNames": {
      "en": "HBG",
      "de": "HBG"
    },
    "locality": "Prangins",
    "lat": 46.4084,
    "lng": 6.252817,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/HBG_(Zeitzeichensender)",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "elevationMeters": 418,
      "structureType": "Anlage",
      "yearDecommissioned": 2012,
      "operatingStatus": "historical",
      "facilityDescription": "Der Zeitzeichensender HBG war ein Zeitübertragungsdienst des Bundesamtes für Metrologie (METAS) in der Schweiz.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Emetteur_HBG_Prangins.jpg/500px-Emetteur_HBG_Prangins.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q447874",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-ch-fernsehturm-st-chrischona",
    "countryCode": "CH",
    "continent": "Europe",
    "region": "Canton of Basel-Stadt",
    "originalName": "Fernsehturm St. Chrischona",
    "englishName": "Swisscom-Sendeturm St. Chrischona",
    "localizedNames": {
      "en": "Swisscom-Sendeturm St. Chrischona",
      "de": "Fernsehturm St. Chrischona"
    },
    "locality": "Bettingen",
    "lat": 47.571761,
    "lng": 7.68711,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernsehturm_St._Chrischona",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "Sendeanlage St. Chrischona"
      ],
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 250.6,
      "elevationMeters": 492,
      "structureType": "Beton/Stahlbeton (Fernseh)",
      "owner": "Swisscom",
      "yearBuilt": 1980,
      "yearOperational": 1984,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernsehturm St. Chrischona, auch Sendeanlage St.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Aerial_view_-_Fernsehturm_St._Chrischona5.jpg/500px-Aerial_view_-_Fernsehturm_St._Chrischona5.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q378221",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-ch-sendeturm-chasseral",
    "countryCode": "CH",
    "continent": "Europe",
    "region": "Nods",
    "originalName": "Sendeturm Chasseral",
    "englishName": "Communication Tower Chasseral",
    "localizedNames": {
      "en": "Communication Tower Chasseral",
      "de": "Sendeturm Chasseral"
    },
    "address": "Chasseral 300, 2518 Nods",
    "locality": "Chasseral",
    "lat": 47.133244,
    "lng": 7.060489,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sendeturm_Chasseral",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 114,
      "elevationMeters": 1600,
      "antennaType": "2010",
      "structureType": "Beton/Stahl/Stahlbeton (Turm)",
      "owner": "Swisscom Broadcast",
      "yearBuilt": 1975,
      "yearOperational": 1983,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Sendeanlage_Nods_Chasseral_01_11.jpg/500px-Sendeanlage_Nods_Chasseral_01_11.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1465655",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-ch-sendeturm-bern-bantiger",
    "countryCode": "CH",
    "continent": "Europe",
    "region": "Bolligen",
    "originalName": "Sendeturm Bern-Bantiger",
    "englishName": "Bantiger TV Tower",
    "localizedNames": {
      "en": "Bantiger TV Tower",
      "de": "Fernsehturm Bern-Bantiger"
    },
    "locality": "Berg Bantiger bei Bolligen",
    "lat": 46.977794,
    "lng": 7.528642,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sendeturm_Bern-Bantiger",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 196.2,
      "elevationMeters": 941,
      "structureType": "Beton/Stahlbeton (Turm)",
      "owner": "Swisscom",
      "yearBuilt": 1992,
      "yearOperational": 1997,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Aussichtsturm_Bantiger.JPG/500px-Aussichtsturm_Bantiger.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407261",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-ch-sender-rigi",
    "countryCode": "CH",
    "continent": "Europe",
    "region": "Arth",
    "originalName": "Sender Rigi",
    "englishName": "Sendeanlage Rigi Kulm",
    "localizedNames": {
      "en": "Sendeanlage Rigi Kulm",
      "de": "Sender Rigi"
    },
    "locality": "Rigi bei Arth SZ",
    "lat": 47.056567,
    "lng": 8.485119,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Rigi",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 96,
      "elevationMeters": 1795,
      "structureType": "Stahlbeton (Turm)",
      "yearBuilt": 1995,
      "yearOperational": 1998,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Rigi ist eine Sendeanlage der Swisscom auf der Rigi, einem 1798 Meter hohen Berg in der Zentralschweiz. Als Antennenträger dient ein von 1995 bis 1997 errichteter, 96 Meter hoher, freistehender…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Sendeturm_Rigi.jpg/500px-Sendeturm_Rigi.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q15128307",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-ch-fernsehturm-uetliberg",
    "countryCode": "CH",
    "continent": "Europe",
    "region": "Canton of Zurich",
    "originalName": "Fernsehturm Uetliberg",
    "englishName": "Uetliberg TV-tower",
    "localizedNames": {
      "en": "Uetliberg TV-tower",
      "de": "Fernsehturm Uetliberg"
    },
    "locality": "Uetliberg bei Zürich",
    "lat": 47.351368,
    "lng": 8.490244,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernsehturm_Uetliberg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 186.7,
      "antennaHeightMeters": 46.4,
      "elevationMeters": 854,
      "structureType": "Stahl/Beton/Stahlbeton/GFK (Fernseh)",
      "owner": "Swisscom",
      "yearBuilt": 1987,
      "yearOperational": 1990,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernsehturm Uetliberg ist ein 187 Meter hoher Sendeturm aus Stahlbeton mit einem Stahlturm-Aufsatz auf dem Uetliberg bei Zürich. Der Fernsehturm dient der Swisscom Broadcast zur Verbreitung von Radio- und…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Zuerich_Uetliberg_Sendeturm.jpg/500px-Zuerich_Uetliberg_Sendeturm.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q691044",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-ch-sender-santis",
    "countryCode": "CH",
    "continent": "Europe",
    "region": "Canton of Appenzell Innerrhoden",
    "originalName": "Sender Säntis",
    "englishName": "Säntis transmitter",
    "localizedNames": {
      "en": "Säntis transmitter",
      "de": "Sender Säntis"
    },
    "locality": "Säntis",
    "lat": 47.249389,
    "lng": 9.342661,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_S%C3%A4ntis",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 123.5,
      "elevationMeters": 2501,
      "structureType": "Stahl (Turm)",
      "owner": "Swisscom",
      "yearBuilt": 1995,
      "yearOperational": 1998,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Säntis ist ein 123 Meter hoher Sendeturm aus Stahlbeton auf dem Säntis. Der Turm dient dem Unternehmen Swisscom Broadcast zur Verbreitung von Radio- und bis 2019 auch von Fernsehprogrammen in der gesamten…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/S%C3%A4ntis_Bergstation_und_Gipfel_20210812.jpg/500px-S%C3%A4ntis_Bergstation_und_Gipfel_20210812.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270612",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-sk-fernsehturm-bratislava",
    "countryCode": "SK",
    "continent": "Europe",
    "region": "Bratislava",
    "originalName": "Fernsehturm Bratislava",
    "englishName": "Kamzík TV Tower",
    "localizedNames": {
      "ko": "캄지크 텔레비전 타워",
      "en": "Kamzík TV Tower",
      "ja": "カムジークテレビ塔",
      "de": "Fernsehturm Bratislava"
    },
    "locality": "Bratislava",
    "lat": 48.182533,
    "lng": 17.094692,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernsehturm_Bratislava",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 200,
      "elevationMeters": 433,
      "structureType": "Stahl, Beton (Fernseh)",
      "yearBuilt": 1975,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernsehturm Bratislava (slowakisch Televízna veža na Kamzíku) ist ein 200 Meter hoher Stahlbetonturm, der sich auf 433 m n.m. auf dem Berg Kamzík (deutsch Gemsenberg) befindet.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Bratislava_-_Fernsehturm_%28a%29.JPG/500px-Bratislava_-_Fernsehturm_%28a%29.JPG?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1407277",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-si-sender-beli-kriz",
    "countryCode": "SI",
    "continent": "Europe",
    "region": "Piran",
    "originalName": "Sender Beli Križ",
    "englishName": "Sender Beli Križ",
    "localizedNames": {
      "de": "Sender Beli Križ"
    },
    "locality": "Piran",
    "lat": 45.520883,
    "lng": 13.575497,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Beli_Kri%C5%BE",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 123.6,
      "elevationMeters": 91,
      "structureType": "Stahl (Mast)",
      "owner": "Radiotelevizija Slovenija",
      "yearBuilt": 2008,
      "yearOperational": 2008,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Beli Križ (wörtlich übersetzt Weißes Kreuz) ist eine Sendeanlage der Radiotelevizija Slovenija für Hörfunk und Fernsehen auf einer Anhöhe in Piran im äußersten Südwesten Sloweniens. Als Antennenträger…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Piran_Portoroz_Salzlagerhallen_und_Sender_Beli_Kri%C5%BE-1553.jpg/500px-Piran_Portoroz_Salzlagerhallen_und_Sender_Beli_Kri%C5%BE-1553.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q15128227",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-es-torreta-de-guardamar",
    "countryCode": "ES",
    "continent": "Europe",
    "region": "Guardamar del Segura",
    "originalName": "Torreta de Guardamar",
    "englishName": "Torreta de Guardamar",
    "localizedNames": {
      "en": "Torreta de Guardamar",
      "de": "Torreta de Guardamar"
    },
    "locality": "Guardamar del Segura",
    "lat": 38,
    "lng": 0,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Torreta_de_Guardamar",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "longwave-transmitter",
      "structureHeightMeters": 370,
      "structureType": "Anlage",
      "yearBuilt": 1962,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Torreta-Guardamar.jpg/500px-Torreta-Guardamar.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q279461",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-hu-sender-lakihegy",
    "countryCode": "HU",
    "continent": "Europe",
    "region": "Szigetszentmiklós",
    "originalName": "Sender Lakihegy",
    "englishName": "Lakihegy Tower",
    "localizedNames": {
      "en": "Lakihegy Tower",
      "ja": "Lakihegyタワー",
      "de": "Lakihegy"
    },
    "locality": "Szigetszentmiklós-Lakihegy",
    "lat": 47.373184,
    "lng": 19.004803,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Lakihegy",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen",
      "https://en.wikipedia.org/wiki/Lakihegy_Tower"
    ],
    "details": {
      "facilityType": "longwave-transmitter",
      "structureHeightMeters": 314,
      "antennaType": "2006",
      "structureType": "Stahl (Mast)",
      "yearBuilt": 1933,
      "yearOperational": 1933,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Lakihegy ist ein Sendeturm bei Szigetszentmiklós auf der Donau-Insel Csepel in Ungarn.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Lakihegyi_adotorony.jpg/500px-Lakihegyi_adotorony.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q366333",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-hu-sender-solt",
    "countryCode": "HU",
    "continent": "Europe",
    "region": "Solt",
    "originalName": "Sender Solt",
    "englishName": "Transmitter Solt",
    "localizedNames": {
      "en": "Transmitter Solt",
      "de": "Sender Solt"
    },
    "locality": "Solt",
    "lat": 46.834272,
    "lng": 19.031426,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Solt",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "mediumwave-transmitter",
      "structureHeightMeters": 303.6,
      "structureType": "Stahl (Mast)",
      "owner": "Magyar Posta",
      "yearBuilt": 1972,
      "yearOperational": 1977,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Solt ist ein Mittelwellen-Sendemast in der ungarischen Stadt Solt, ca. 80 km südlich von Budapest.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Antennenmast_Solt.jpg/500px-Antennenmast_Solt.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1289873",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-gb-sender-droitwich",
    "countryCode": "GB",
    "continent": "Europe",
    "region": "Wychavon",
    "originalName": "Sender Droitwich",
    "englishName": "Droitwich Transmitting Station",
    "localizedNames": {
      "en": "Droitwich Transmitting Station",
      "de": "Sender Droitwich"
    },
    "locality": "Wychavon",
    "lat": 52.296667,
    "lng": -2.105278,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Droitwich",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen",
      "https://en.wikipedia.org/wiki/Droitwich_Transmitting_Station"
    ],
    "details": {
      "facilityType": "longwave-transmitter",
      "structureHeightMeters": 700,
      "yearBuilt": 1930,
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Droitwich ist eine Sendeanlage für Mittel-, ehemals auch Langwelle, die 1934 in der Nähe von Droitwich Spa in England in Betrieb genommen wurde. Betreiber ist das Telekommunikationsunternehmen Arqiva im…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Droitwichtransmitter.jpg/500px-Droitwichtransmitter.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1740207",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-gb-sender-burghead",
    "countryCode": "GB",
    "continent": "Europe",
    "region": "Moray",
    "originalName": "Sender Burghead",
    "englishName": "Burghead transmitting station",
    "localizedNames": {
      "en": "Burghead transmitting station",
      "de": "Sender Burghead"
    },
    "locality": "Moray",
    "lat": 57.698889,
    "lng": -3.478056,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Burghead",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "longwave-transmitter",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Burghead ist eine Sendeanlage für Lang- und Mittelwelle in der Nähe von Burghead in Schottland. Der erste Mittelwellensender ging am 12.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Burghead_masts.jpg/500px-Burghead_masts.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270177",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-gb-sender-westerglen",
    "countryCode": "GB",
    "continent": "Europe",
    "region": "Falkirk",
    "originalName": "Sender Westerglen",
    "englishName": "Westerglen transmitting station",
    "localizedNames": {
      "en": "Westerglen transmitting station",
      "de": "Sender Westerglen"
    },
    "locality": "Falkirk",
    "lat": 55.975,
    "lng": -3.818333,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Westerglen",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "longwave-transmitter",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Westerglen ist eine Sendeanlage bei Westerglen Farm, 3 km südwestlich von Falkirk, einer Ortschaft ca. 50 Kilometer nordöstlich von Glasgow.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Westerglen_AM_transmitter%2C_masts.jpg/500px-Westerglen_AM_transmitter%2C_masts.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q370249",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-gb-sender-brookmans-park",
    "countryCode": "GB",
    "continent": "Europe",
    "region": "North Mymms",
    "originalName": "Sender Brookmans Park",
    "englishName": "Brookmans Park transmitting station",
    "localizedNames": {
      "en": "Brookmans Park transmitting station",
      "ja": "ブルックマンズ・パーク",
      "de": "Sender Brookmans Park"
    },
    "locality": "North Mymms",
    "lat": 51.728889,
    "lng": -0.1775,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Brookmans_Park",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "mediumwave-transmitter",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Brookmans Park ist eine Sendeanlage für Mittelwellenrundfunk nördlich von London in Hertfordshire. Der von Peter Pendleton Eckersley entworfene Sender wurde ab 1927 von der BBC als erster einer Reihe von…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/United_Kingdom_adm_location_map.svg/500px-United_Kingdom_adm_location_map.svg.png?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q942081",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-gb-sender-orfordness",
    "countryCode": "GB",
    "continent": "Europe",
    "region": "GB",
    "originalName": "Sender Orfordness",
    "englishName": "Orfordness transmitting station",
    "localizedNames": {
      "en": "Orfordness transmitting station",
      "de": "Sender Orfordness"
    },
    "locality": "Orford Ness",
    "lat": 52.10393,
    "lng": 1.57614,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Orfordness",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "mediumwave-transmitter",
      "elevationMeters": 3,
      "structureType": "Stahl (Anlage)",
      "owner": "Cobra Mist Ltd.",
      "operatingStatus": "inactive",
      "facilityDescription": "Der Sender Orfordness ist eine weitgehend außer Betrieb befindliche Sendeeinrichtung in Orford Ness in der Grafschaft Suffolk im Vereinigten Königreich. Sie wurde im Mai 2012 nach 30 Betriebsjahren abgeschaltet.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Orford_Ness_transmitter_station_-_geograph.org.uk_-_581061.jpg/500px-Orford_Ness_transmitter_station_-_geograph.org.uk_-_581061.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270497",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-gb-fernsehturm-emley-moor",
    "countryCode": "GB",
    "continent": "Europe",
    "region": "Huddersfield",
    "originalName": "Fernsehturm Emley Moor",
    "englishName": "Emley Moor transmitting station",
    "localizedNames": {
      "ko": "아르키바 타워",
      "en": "Emley Moor transmitting station",
      "zhCN": "恩雷穆发射塔",
      "zhTW": "恩雷穆發射塔",
      "de": "Fernsehturm Emley Moor"
    },
    "locality": "Yorkshire",
    "lat": 53.612036,
    "lng": -1.664447,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Fernsehturm_Emley_Moor",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen",
      "https://en.wikipedia.org/wiki/Emley_Moor_transmitting_station"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 330.5,
      "elevationMeters": 258,
      "structureType": "Stahl, Beton (Fernseh)",
      "yearBuilt": 1969,
      "operatingStatus": "active",
      "facilityDescription": "Der Fernsehturm Emley Moor (früher: NTL Tower) ist ein 330,5 Meter hoher Fernsehturm in Yorkshire. Er ist nach dem Sender Belmont das zweithöchste Bauwerk des Landes und das höchste frei stehende Bauwerk des…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/EmleyMoorMastSpring2006.jpg/500px-EmleyMoorMastSpring2006.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q638586",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-gb-sender-belmont",
    "countryCode": "GB",
    "continent": "Europe",
    "region": "GB",
    "originalName": "Sender Belmont",
    "englishName": "Belmont transmitting station",
    "localizedNames": {
      "en": "Belmont transmitting station",
      "de": "Sender Belmont"
    },
    "lat": 53.336361,
    "lng": -0.171333,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Belmont",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen",
      "https://en.wikipedia.org/wiki/Belmont_transmitting_station"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Belmont ist eine Sendeanlage bei Donington on Bain in der Nähe von Market Rasen und Louth in Lincolnshire (Großbritannien) zur Verbreitung von Fernseh- und Hörfunkprogrammen im UKW-Bereich. Der 1965…",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/7/7c/Belmont_-_geograph.org.uk_-_619487.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "wikidataId": "Q1755026",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-gb-sender-skelton",
    "countryCode": "GB",
    "continent": "Europe",
    "region": "Skelton",
    "originalName": "Sender Skelton",
    "englishName": "Skelton Transmitting Station",
    "localizedNames": {
      "en": "Skelton Transmitting Station",
      "de": "Sender Skelton"
    },
    "locality": "Skelton",
    "lat": 54.723889,
    "lng": -2.883611,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Skelton",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen",
      "https://en.wikipedia.org/wiki/Skelton_Transmitting_Station"
    ],
    "details": {
      "facilityType": "international-broadcast-facility",
      "operatingStatus": "active",
      "facilityDescription": "Der Sender Skelton ist eine Sendeanlage für Kurz- und Längstwelle (LORAN-C) in England in der Nähe von Skelton, in der Grafschaft Cumbria, acht Kilometer nordwestlich von Penrith. Sie gehört der Babcock International…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Skelton_Transmitting_Station_-_geograph.org.uk_-_134785.jpg/500px-Skelton_Transmitting_Station_-_geograph.org.uk_-_134785.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2790754",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-id-radio-malabar",
    "countryCode": "ID",
    "continent": "Asia",
    "region": "Malabar, Indonesia",
    "originalName": "Radio Malabar",
    "englishName": "Malabar Radio Station",
    "localizedNames": {
      "en": "Malabar Radio Station",
      "de": "Radio Malabar"
    },
    "locality": "Malabar, Indonesia",
    "lat": -7.116389,
    "lng": 107.606111,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia GeoCoordinates",
    "verificationStatus": "partially-verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Radio_Malabar",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "longwave-transmitter",
      "operatingStatus": "active",
      "facilityDescription": "Radio Malabar (indonesisch: Stasiun Radio Malabar) war von 1923 bis 1942 eine niederländische Langwellen­sendeanlage im damaligen Niederländisch-Ostindien. Sie stand etwa 20 km südlich der Stadt Bandung auf dem…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/KITLV_A123_-_Het_radiostation_te_Malabar%2C_KITLV_158881.tiff/lossy-page1-500px-KITLV_A123_-_Het_radiostation_te_Malabar%2C_KITLV_158881.tiff.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q16919004",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-th-kurzwellensender-udon-thani",
    "countryCode": "TH",
    "continent": "Asia",
    "region": "Ban Dung",
    "originalName": "Kurzwellensender Udon Thani",
    "englishName": "Kurzwellensender Udon Thani",
    "localizedNames": {
      "de": "Kurzwellensender Udon Thani"
    },
    "locality": "Amphoe Ban Dung",
    "lat": 17.674464,
    "lng": 103.200306,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Kurzwellensender_Udon_Thani",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "formerNames": [
        "สถานีวิทยุอุดรธานี"
      ],
      "facilityType": "international-broadcast-facility",
      "elevationMeters": 191,
      "structureType": "Anlage",
      "operatingStatus": "active",
      "facilityDescription": "Der Kurzwellensender Udon Thani (Thai: สถานีวิทยุอุดรธานี) befindet sich im Landkreis (Amphoe) Ban Dung der Provinz Udon Thani. Der Sender wird als Relaisstation von der Voice of America…",
      "wikidataId": "Q1430747",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-pl-sender-heilsberg",
    "countryCode": "PL",
    "continent": "Europe",
    "region": "Lidzbark Warmiński",
    "originalName": "Sender Heilsberg",
    "englishName": "Transmitter Heilsberg",
    "localizedNames": {
      "en": "Transmitter Heilsberg",
      "de": "Sender Heilsberg"
    },
    "locality": "Lidzbark Warmiński",
    "lat": 54.139,
    "lng": 20.565,
    "coordinateAccuracy": "exact",
    "coordinateSource": "de.wikipedia Infobox Sendeanlage / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://de.wikipedia.org/wiki/Sender_Heilsberg",
      "https://de.wikipedia.org/wiki/Liste_bekannter_Sendeanlagen"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "structureHeightMeters": 83,
      "structureType": "Anlage",
      "owner": "Emitel",
      "yearDecommissioned": 1935,
      "operatingStatus": "historical",
      "facilityDescription": "Der Sender Heilsberg ist eine Sendeanlage in Ermland-Masuren in Polen. Die Anlage wurde als deutscher Großsender für das Programm \"Königsberg I\" im ehemaligen Ostpreußen, rund drei Kilometer nordwestlich von…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/RON_Lidzbark_Warmi%C5%84ski.jpg/500px-RON_Lidzbark_Warmi%C5%84ski.jpg?utm_source=de.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q460155",
      "sourceLanguage": "de"
    }
  },
  {
    "id": "gf-cn-oriental-pearl-tower",
    "countryCode": "CN",
    "continent": "Asia",
    "region": "Shanghai",
    "originalName": "Oriental Pearl Tower",
    "englishName": "Oriental Pearl Tower",
    "localizedNames": {
      "ko": "동방명주탑",
      "en": "Oriental Pearl Tower",
      "ja": "東方明珠電視塔",
      "zhCN": "东方明珠广播电视塔",
      "zhTW": "東方明珠廣播電視塔",
      "de": "Oriental Pearl Tower"
    },
    "locality": "Shanghai",
    "lat": 31.241669,
    "lng": 121.494717,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Oriental_Pearl_Tower"
    ],
    "details": {
      "facilityType": "television-broadcast-tower",
      "structureHeightMeters": 468,
      "antennaHeightMeters": 468,
      "elevationMeters": 29,
      "structureType": "Communication, hotel, observation, restaurant",
      "yearBuilt": 1998,
      "operatingStatus": "active",
      "facilityDescription": "The Oriental Pearl Tower is a futurist TV tower in Lujiazui, Shanghai. Built from 1991 to 1994, the tower was the tallest structure in China until the completion of nearby World Financial Center in 2007.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Oriental_Pearl_Tower_20251126.jpg/500px-Oriental_Pearl_Tower_20251126.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "https://orientalpearltower.com",
      "wikidataId": "Q223207",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-cn-canton-tower",
    "countryCode": "CN",
    "continent": "Asia",
    "region": "Chigang Subdistrict",
    "originalName": "Canton Tower",
    "englishName": "Canton Tower",
    "localizedNames": {
      "ko": "광저우 타워",
      "en": "Canton Tower",
      "ja": "広州塔",
      "de": "Canton Tower"
    },
    "locality": "Chigang Subdistrict",
    "lat": 23.108889,
    "lng": 113.318889,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Canton_Tower"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "structureHeightMeters": 600,
      "antennaHeightMeters": 602,
      "structureType": "Mixed use:, Restaurant, Observation, Telecommunications",
      "yearBuilt": 2010,
      "operatingStatus": "active",
      "facilityDescription": "The Canton Tower (Chinese: 广州塔), formally Guangzhou TV Astronomical and Sightseeing Tower (Chinese: 广州电视台天文及观光塔), is a 600-metre-tall (2,000 ft) multipurpose observation tower in the Haizhu District of Guangzhou…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Canton_Tower_20241027_%28cropped%29.jpg/500px-Canton_Tower_20241027_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "https://www.cantontower.com/",
      "wikidataId": "Q168400",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-cn-central-radio-and-television-tower",
    "countryCode": "CN",
    "continent": "Asia",
    "region": "Ganjiakou Subdistrict",
    "originalName": "Central Radio and Television Tower",
    "englishName": "Central Radio and Television Tower",
    "localizedNames": {
      "en": "Central Radio and Television Tower",
      "ja": "中央広播電視塔",
      "de": "Zentraler Fernsehturm Peking"
    },
    "locality": "Ganjiakou Subdistrict",
    "lat": 39.91806,
    "lng": 116.30028,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Central_Radio_and_Television_Tower"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "structureHeightMeters": 405,
      "antennaHeightMeters": 405,
      "structureType": "Telecommunications",
      "yearBuilt": 1992,
      "operatingStatus": "active",
      "facilityDescription": "The Central Radio and Television Tower (Chinese: 中央广播电视塔) is a 405-metre-tall (1,329 ft) telecommunications- and observation tower in the Haidian district of Beijing, China. It was the tallest structure in the city…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Central_TV_Tower_from_Yuyuantan_%2820211022095011%29.jpg/500px-Central_TV_Tower_from_Yuyuantan_%2820211022095011%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q190377",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-cn-tianjin-radio-and-television-tower",
    "countryCode": "CN",
    "continent": "Asia",
    "region": "Tianjin",
    "originalName": "Tianjin Radio and Television Tower",
    "englishName": "Tianjin Radio and Television Tower",
    "localizedNames": {
      "ko": "톈진 방송탑",
      "en": "Tianjin Radio and Television Tower",
      "ja": "天津テレビ塔",
      "de": "Tianjin Radio- und Fernsehturm"
    },
    "locality": "Tianjin",
    "lat": 39.091944,
    "lng": 117.175,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Tianjin_Radio_and_Television_Tower"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "structureHeightMeters": 415.2,
      "yearBuilt": 1991,
      "operatingStatus": "active",
      "facilityDescription": "The Tianjin Radio and Television Tower is a 415.2-meter-tall (1,362 ft) tower in Tianjin, China, used primarily for communication. It is the 8th tallest freestanding tower in the world.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Tianjin_TV_Tower_Grounds.jpg/500px-Tianjin_TV_Tower_Grounds.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1353260",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-cn-dragon-tower",
    "countryCode": "CN",
    "continent": "Asia",
    "region": "Harbin",
    "originalName": "Dragon Tower",
    "englishName": "Dragon Tower",
    "localizedNames": {
      "en": "Dragon Tower",
      "ja": "龍塔",
      "zhCN": "龙塔",
      "zhTW": "龍塔",
      "de": "Drachenturm"
    },
    "locality": "Harbin",
    "lat": 45.745986,
    "lng": 126.674444,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Dragon_Tower"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "antennaHeightMeters": 335.9,
      "structureType": "Steel lattice television and observation tower",
      "yearBuilt": 2000,
      "operatingStatus": "active",
      "facilityDescription": "Dragon Tower, also known as Long Ta (Chinese: 龙塔; pinyin: lóng tǎ) or Heilongjiang Tower (Chinese: 黑龙江塔), is a 336 m (1,102 ft) tall multi-purpose Chinese steel lattice television and observation tower. The Long Ta…",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/3/33/DragonTower.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "wikidataId": "Q129194",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-cn-zhongyuan-tower",
    "countryCode": "CN",
    "continent": "Asia",
    "region": "Zhengzhou",
    "originalName": "Zhongyuan Tower",
    "englishName": "Zhongyuan Tower",
    "localizedNames": {
      "en": "Zhongyuan Tower",
      "ja": "中原福塔",
      "de": "Fernsehturm Zhengzhou"
    },
    "locality": "Zhengzhou",
    "lat": 34.724722,
    "lng": 113.722778,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Zhongyuan_Tower"
    ],
    "details": {
      "facilityType": "broadcast-tower",
      "structureHeightMeters": 388,
      "antennaHeightMeters": 388,
      "structureType": "Steel freestanding tower",
      "yearBuilt": 2011,
      "operatingStatus": "active",
      "facilityDescription": "Zhongyuan Tower, also known as Henan Radio and Television Tower or \"Tower of Fortune\", is located in Zhengzhou, China. It is a multi-functional commercial, artistic and cultural center integrating radio and…",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/1/1e/HnzyftB.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "officialWebsite": "http://www.zhongyuanfuta.com/",
      "wikidataId": "Q65245",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-cn-tianfu-panda-tower",
    "countryCode": "CN",
    "continent": "Asia",
    "region": "Chengdu",
    "originalName": "Tianfu Panda Tower",
    "englishName": "Tianfu Panda Tower",
    "localizedNames": {
      "en": "Tianfu Panda Tower",
      "de": "West Pearl Tower"
    },
    "locality": "Chengdu",
    "lat": 30.664597,
    "lng": 104.092222,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Tianfu_Panda_Tower"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "antennaHeightMeters": 339,
      "structureType": "Television tower",
      "yearBuilt": 2006,
      "operatingStatus": "active",
      "facilityDescription": "Tianfu Panda Tower (Chinese: 天府熊猫塔), also known as the 339 TV Tower, is a 339-meter (1,112 ft) radio and television tower in Chenghua, Chengdu, Sichuan, China. It stands at 168 Mengzhuiwan Street, by the Jin River.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Niushikou%2C_Jinjiang%2C_Chengdu%2C_Sichuan%2C_China_-_panoramio_%28cropped%29_%28cropped%29.jpg/500px-Niushikou%2C_Jinjiang%2C_Chengdu%2C_Sichuan%2C_China_-_panoramio_%28cropped%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2118734",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-tw-national-radio-museum",
    "countryCode": "TW",
    "continent": "Asia",
    "region": "Minsyong Township",
    "originalName": "National Radio Museum",
    "englishName": "National Radio Museum",
    "localizedNames": {
      "en": "National Radio Museum",
      "ja": "国家放送文物館",
      "zhTW": "國家廣播文物館"
    },
    "locality": "Minsyong Township",
    "lat": 23.5647,
    "lng": 120.4297,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/National_Radio_Museum"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "structureType": "museum",
      "owner": "Radio Taiwan International",
      "yearBuilt": 1938,
      "operatingStatus": "active",
      "facilityDescription": "The National Radio Museum (traditional Chinese: 國家廣播文物館; simplified Chinese: 国家广播文物馆; pinyin: Guójiā Guǎngbò Wénwùguǎn) is a museum about radio broadcasting in Minxiong Township, Chiayi County, Taiwan.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/National_Radio_Museum_and_a_transmission_antenna_%28Taiwan%29.jpg/500px-National_Radio_Museum_and_a_transmission_antenna_%28Taiwan%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "http://museum.rti.org.tw/index.asp?lan=en",
      "wikidataId": "Q10926809",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-hk-mount-gough",
    "countryCode": "HK",
    "continent": "Asia",
    "region": "Hong Kong",
    "originalName": "Mount Gough",
    "englishName": "Mount Gough",
    "localizedNames": {
      "en": "Mount Gough"
    },
    "locality": "Hong Kong",
    "lat": 22.268481,
    "lng": 114.158936,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Mount_Gough"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "elevationMeters": 384,
      "operatingStatus": "active",
      "facilityDescription": "Mount Gough (Chinese: 歌賦山; Jyutping: go1fu3 saan1) is a peak on Hong Kong Island, Hong Kong. It lies directly east of Victoria Peak and rises to a height of 479 metres (1,572 ft) above Admiralty.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Mount_Gough_1.jpg/500px-Mount_Gough_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q6920948",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-hk-temple-hill",
    "countryCode": "HK",
    "continent": "Asia",
    "region": "Hong Kong",
    "originalName": "Temple Hill",
    "englishName": "Temple Hill",
    "localizedNames": {
      "en": "Temple Hill"
    },
    "locality": "Hong Kong",
    "lat": 22.356094,
    "lng": 114.206572,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Temple_Hill_(Hong_Kong)"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "elevationMeters": 488,
      "operatingStatus": "active",
      "facilityDescription": "Temple Hill, also known as Tsz Wan Shan (Chinese: 慈雲山), is a hill between New Kowloon and the New Territories, Hong Kong. It peaks at 488 m.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Temple_Hill_1.jpg/500px-Temple_Hill_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q15043766",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-in-pitampura-tv-tower",
    "countryCode": "IN",
    "continent": "Asia",
    "region": "New Delhi",
    "originalName": "Pitampura TV Tower",
    "englishName": "Pitampura TV Tower",
    "localizedNames": {
      "en": "Pitampura TV Tower",
      "de": "Fernsehturm Pitampura"
    },
    "locality": "New Delhi",
    "lat": 28.69721,
    "lng": 77.15035,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Pitampura_TV_Tower"
    ],
    "details": {
      "facilityType": "television-broadcast-tower",
      "antennaHeightMeters": 235,
      "operatingStatus": "active",
      "facilityDescription": "Pitampura TV Tower is a 235-metre (771 ft)-tall television tower, built in 1988, with an observation deck that is located in Pitam Pura, Delhi, India. Dilli Haat Pitampura is also situated near the TV tower.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Pitampura_TV_Tower%2C_Delhi%2C_India.jpg/500px-Pitampura_TV_Tower%2C_Delhi%2C_India.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q924451",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-in-mumbai-television-tower",
    "countryCode": "IN",
    "continent": "Asia",
    "region": "Mumbai",
    "originalName": "Mumbai Television Tower",
    "englishName": "Mumbai Television Tower",
    "localizedNames": {
      "en": "Mumbai Television Tower",
      "zhCN": "孟买电视塔",
      "zhTW": "孟買電視塔",
      "de": "Sendeturm Mumbai"
    },
    "locality": "Mumbai",
    "lat": 19.007222,
    "lng": 72.82,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Mumbai_Television_Tower"
    ],
    "details": {
      "facilityType": "television-broadcast-tower",
      "structureHeightMeters": 300,
      "structureType": "Steel lattice television tower",
      "operatingStatus": "active",
      "facilityDescription": "The Mumbai Television Tower, also known as the Worli Doordarshan Tower, is the television tower owned by Doordarshan, the public-broadcaster located in the city of Mumbai in India. It stands at 300 metres (984 feet)…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Worlifrombandra.jpg/500px-Worlifrombandra.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1759799",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-in-rameswaram-tv-tower",
    "countryCode": "IN",
    "continent": "Asia",
    "region": "Rameswaram",
    "originalName": "Rameswaram TV Tower",
    "englishName": "Rameswaram TV Tower",
    "localizedNames": {
      "en": "Rameswaram TV Tower",
      "zhCN": "拉梅斯沃勒姆电视塔",
      "zhTW": "拉梅斯沃勒姆電視塔",
      "de": "Fernsehturm Rameswaram"
    },
    "locality": "Rameswaram",
    "lat": 9.292639,
    "lng": 79.309083,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Rameswaram_TV_Tower"
    ],
    "details": {
      "facilityType": "television-broadcast-tower",
      "antennaHeightMeters": 323,
      "structureType": "TV Broadcast",
      "yearBuilt": 1995,
      "operatingStatus": "active",
      "facilityDescription": "The Rameswaram TV Tower is a free-standing tower that was built in 1995. Standing at 323 metres (1,060 ft), it is the second tallest structure in India.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Rameswaram_tv_tower.jpg/500px-Rameswaram_tv_tower.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q187992",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-in-fazilka-tv-tower",
    "countryCode": "IN",
    "continent": "Asia",
    "region": "Fazilka",
    "originalName": "Fazilka TV Tower",
    "englishName": "Fazilka TV Tower",
    "localizedNames": {
      "en": "Fazilka TV Tower",
      "zhCN": "法齐尔卡电视塔",
      "zhTW": "法齊爾卡電視塔",
      "de": "Fernsehturm Fazilka"
    },
    "locality": "Fazilka",
    "lat": 30.395672,
    "lng": 74.032742,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Fazilka_TV_Tower"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 304.8,
      "structureType": "Lattice television tower",
      "yearBuilt": 2007,
      "operatingStatus": "active",
      "facilityDescription": "Fazilka TV Tower, often nicknamed the Fazilka Eiffel Tower, is a 304.8 m (1,000 ft) tall lattice tower at Fazilka, Punjab, India, which is used for FM-/TV-broadcasting in the whole of Punjab. The tower is currently…",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/8/8e/Fernsehturm_fazilka.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "wikidataId": "Q5439201",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-in-samatra-tv-tower",
    "countryCode": "IN",
    "continent": "Asia",
    "region": "Bhuj",
    "originalName": "Samatra TV Tower",
    "englishName": "Samatra TV Tower",
    "localizedNames": {
      "en": "Samatra TV Tower",
      "de": "Fernsehturm Samatra"
    },
    "locality": "Bhuj",
    "lat": 23.191859,
    "lng": 69.476877,
    "coordinateAccuracy": "exact",
    "coordinateSource": "Wikidata (P625)",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Samatra_TV_tower"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "antennaHeightMeters": 300,
      "structureType": "TV and radio broadcasting tower",
      "yearBuilt": 1999,
      "operatingStatus": "active",
      "facilityDescription": "Samatra TV tower is a television and radio broadcasting tower located near Samatra village, 12 miles (19 km) west of Bhuj in Kutch district, Gujarat, India. It was completed in 1999.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Samatra_TV_Tower.jpg/500px-Samatra_TV_Tower.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q7408906",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-id-tvri-tower",
    "countryCode": "ID",
    "continent": "Asia",
    "region": "Jakarta",
    "originalName": "TVRI Tower",
    "englishName": "TVRI Tower",
    "localizedNames": {
      "en": "TVRI Tower"
    },
    "locality": "Jakarta",
    "lat": -6.212778,
    "lng": 106.800556,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/TVRI_Tower"
    ],
    "details": {
      "facilityType": "television-broadcast-tower",
      "structureHeightMeters": 144,
      "antennaHeightMeters": 42,
      "structureType": "television tower",
      "owner": "Televisi Republik Indonesia",
      "operatingStatus": "active",
      "facilityDescription": "The TVRI Tower (Indonesian: Menara TVRI) is a 144-metre high television transmitter tower located in Jakarta, Indonesia. Started construction on 1 April 1975 and completed on 24 August 1977, this tower was at one…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/TVRITower.jpg/500px-TVRITower.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q28724430",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-ph-millennium-transmitter",
    "countryCode": "PH",
    "continent": "Asia",
    "region": "Quezon City",
    "originalName": "Millennium Transmitter",
    "englishName": "Millennium Transmitter",
    "localizedNames": {
      "en": "Millennium Transmitter"
    },
    "locality": "Quezon City",
    "lat": 14.640378,
    "lng": 121.036689,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Millennium_Transmitter"
    ],
    "details": {
      "facilityType": "historical-transmitter",
      "owner": "ABS-CBN Corporation",
      "yearBuilt": 1969,
      "operatingStatus": "historical",
      "facilityDescription": "The Millennium Transmitter is a soon-to-be-demolished 219.5-meter (720 ft) tall mast transmitter owned by ABS-CBN Corporation and operated by Advanced Media Broadcasting System located at the ABS-CBN Broadcasting…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/04041jfChurches_Buildings_West_North_Avenue_Roads_Edsa_Barangays_Quezon_Cityfvf_04.JPG/500px-04041jfChurches_Buildings_West_North_Avenue_Roads_Edsa_Barangays_Quezon_Cityfvf_04.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q6858962",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-th-baiyoke-tower-ii",
    "countryCode": "TH",
    "continent": "Asia",
    "region": "Ratchathewi",
    "originalName": "Baiyoke Tower II",
    "englishName": "Baiyoke Tower II",
    "localizedNames": {
      "ko": "바이요크 타워 2",
      "en": "Baiyoke Tower II",
      "ja": "バイヨーク・タワーII",
      "de": "Baiyoke Tower 2"
    },
    "locality": "Ratchathewi",
    "lat": 13.754167,
    "lng": 100.540556,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Baiyoke_Tower_II"
    ],
    "details": {
      "facilityType": "television-broadcast-tower",
      "structureHeightMeters": 309,
      "antennaHeightMeters": 328.4,
      "structureType": "Hotel, TV Tower",
      "owner": "Land Development Co. Ltd.",
      "yearBuilt": 1997,
      "operatingStatus": "active",
      "facilityDescription": "Baiyoke Tower II (Thai: อาคารใบหยก 2, RTGS: Akhan Baiyok Song, pronounced [ʔāː.kʰāːn bāj.jòk sɔ̌ːŋ]) is an 88-story, 309 m (1,014 ft) skyscraper hotel at 222 Ratchaprarop Road in the Ratchathewi District of Bangkok,…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Baiyoke_Tower_2_20261106.jpg/500px-Baiyoke_Tower_2_20261106.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "https://www.baiyokehotel.com",
      "wikidataId": "Q804055",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-my-kuala-lumpur-tower",
    "countryCode": "MY",
    "continent": "Asia",
    "region": "Kuala Lumpur",
    "originalName": "Kuala Lumpur Tower",
    "englishName": "Kuala Lumpur Tower",
    "localizedNames": {
      "ko": "쿠알라룸푸르 타워",
      "en": "Kuala Lumpur Tower",
      "ja": "クアラ・ルンプール・タワー",
      "zhCN": "吉隆坡塔",
      "zhTW": "吉隆坡塔",
      "de": "Menara Kuala Lumpur"
    },
    "locality": "Kuala Lumpur",
    "lat": 3.152828,
    "lng": 101.703749,
    "coordinateAccuracy": "exact",
    "coordinateSource": "Wikidata (P625)",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Kuala_Lumpur_Tower"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "structureHeightMeters": 421,
      "antennaHeightMeters": 421,
      "operator": "company",
      "owner": "Government of Malaysia",
      "yearBuilt": 1994,
      "operatingStatus": "active",
      "facilityDescription": "The Kuala Lumpur Tower (Malay: Menara Kuala Lumpur; Jawi: منارا کوالا لومڤور), colloquially referred to as KL Tower, is a 421-meter-tall (1,381-foot) telecommunication tower in Kuala Lumpur, Malaysia. It is the…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Kuala_Lumpur_Tower_20250822_%281%29.jpg/500px-Kuala_Lumpur_Tower_20250822_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "https://www.menarakl.com.my/",
      "wikidataId": "Q745016",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-my-alor-setar-tower",
    "countryCode": "MY",
    "continent": "Asia",
    "region": "Alor Setar",
    "originalName": "Alor Setar Tower",
    "englishName": "Alor Setar Tower",
    "localizedNames": {
      "en": "Alor Setar Tower",
      "ja": "アロースター・タワー",
      "zhCN": "亚罗士打电讯塔",
      "zhTW": "亞羅士打電訊塔",
      "de": "Menara Alor Setar"
    },
    "locality": "Alor Setar",
    "lat": 6.1245,
    "lng": 100.3675,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Alor_Setar_Tower"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "antennaHeightMeters": 165.5,
      "structureType": "Telecommunication, commercial offices, observation",
      "owner": "Telekom Malaysia Berhad (TM)",
      "yearBuilt": 1997,
      "operatingStatus": "active",
      "facilityDescription": "Alor Setar Tower (Malay: Menara Alor Setar), is a 165.5-metre-tall (543 ft) telecommunication tower in Alor Setar, Kedah, Malaysia. It is the third tallest tower in Malaysia behind Kuantan 188, the tallest structure…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Menara_Alor_Setar_01.jpg/500px-Menara_Alor_Setar_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1584276",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-sg-bbc-far-eastern-relay-station",
    "countryCode": "SG",
    "continent": "Asia",
    "region": "SG",
    "originalName": "BBC Far Eastern Relay Station",
    "englishName": "BBC Far Eastern Relay Station",
    "localizedNames": {
      "en": "BBC Far Eastern Relay Station"
    },
    "lat": 1.420152,
    "lng": 103.727832,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/BBC_Far_Eastern_Relay_Station"
    ],
    "details": {
      "facilityType": "international-broadcast-facility",
      "owner": "BBC",
      "yearBuilt": 1977,
      "yearDecommissioned": 2023,
      "operatingStatus": "historical",
      "facilityDescription": "The BBC Far Eastern Relay Station was a broadcast relay station for the BBC World Service and its radio programmes to large parts of Asia on shortwave. Transmitting from a number of different sites, most notably…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/BBC_Kranji_antenna_field_1.jpg/500px-BBC_Kranji_antenna_field_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q122452103",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-mn-mongolian-national-broadcaster",
    "countryCode": "MN",
    "continent": "Asia",
    "region": "MN",
    "originalName": "Mongolian National Broadcaster",
    "englishName": "Mongolian National Broadcaster",
    "localizedNames": {
      "ko": "몽골 국영 방송",
      "en": "Mongolian National Broadcaster",
      "ja": "モンゴル国営放送",
      "zhCN": "蒙古国家广播",
      "zhTW": "蒙古國家廣播",
      "de": "Mongolian National Broadcaster"
    },
    "lat": 47.929152,
    "lng": 106.88949,
    "coordinateAccuracy": "exact",
    "coordinateSource": "Wikidata (P625)",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Mongolian_National_Broadcaster"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "owner": "Mongolian public",
      "operatingStatus": "active",
      "facilityDescription": "The Mongolian National Broadcaster (MNB); Монголын Үндэсний Олон Нийтийн Радио Телевиз (Mongolian for 'Mongolian National Public Radio and Television'; shortened as МҮОНRТ) is the official, state-funded broadcaster…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Logo_of_the_Mongolian_National_Broadcaster.svg/500px-Logo_of_the_Mongolian_National_Broadcaster.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "http://www.mnb.mn/index.php",
      "wikidataId": "Q48770677",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-gb-crystal-palace-transmitting-station",
    "countryCode": "GB",
    "continent": "Europe",
    "region": "London Borough of Bromley",
    "originalName": "Crystal Palace transmitting station",
    "englishName": "Crystal Palace transmitting station",
    "localizedNames": {
      "en": "Crystal Palace transmitting station",
      "ja": "クリスタルパレス送信所",
      "de": "Sender Crystal Palace"
    },
    "locality": "London Borough of Bromley",
    "lat": 51.4242,
    "lng": -0.075,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Crystal_Palace_transmitting_station"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "owner": "Arqiva",
      "yearBuilt": 1956,
      "operatingStatus": "active",
      "facilityDescription": "The Crystal Palace transmitting station, officially known as Arqiva Crystal Palace, is a broadcasting and telecommunications site in the Crystal Palace area of the London Borough of Bromley, England…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Cp_mast.jpg/500px-Cp_mast.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2270193",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-gb-sutton-coldfield-transmitting-station",
    "countryCode": "GB",
    "continent": "Europe",
    "region": "Birmingham",
    "originalName": "Sutton Coldfield transmitting station",
    "englishName": "Sutton Coldfield transmitting station",
    "localizedNames": {
      "en": "Sutton Coldfield transmitting station",
      "ja": "サットン・コールドフィールド送信所"
    },
    "locality": "Birmingham",
    "lat": 52.600556,
    "lng": -1.833889,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Sutton_Coldfield_transmitting_station"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "operatingStatus": "active",
      "facilityDescription": "The Sutton Coldfield transmitting station is a broadcasting and telecommunications facility located in Sutton Coldfield, Birmingham, England. In terms of population covered, it is the third most important transmitter…",
      "wikidataId": "Q7650235",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-gb-holme-moss-transmitting-station",
    "countryCode": "GB",
    "continent": "Europe",
    "region": "Holme Valley",
    "originalName": "Holme Moss transmitting station",
    "englishName": "Holme Moss transmitting station",
    "localizedNames": {
      "en": "Holme Moss transmitting station"
    },
    "locality": "Holme Valley",
    "lat": 53.533221,
    "lng": -1.858187,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Holme_Moss_transmitting_station"
    ],
    "details": {
      "facilityType": "radio-mast",
      "antennaHeightMeters": 228,
      "yearBuilt": 1951,
      "operatingStatus": "active",
      "facilityDescription": "The Holme Moss transmitting station is a radio transmitting station at Holme Moss in West Yorkshire, England. The mast provides VHF coverage of both FM and DAB to a wide area around the mast including Derbyshire,…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Holme_Moss_Transmission_Tower.JPG/500px-Holme_Moss_Transmission_Tower.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q5883395",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-gb-winter-hill-transmitting-station",
    "countryCode": "GB",
    "continent": "Europe",
    "region": "Rivington",
    "originalName": "Winter Hill transmitting station",
    "englishName": "Winter Hill transmitting station",
    "localizedNames": {
      "en": "Winter Hill transmitting station"
    },
    "locality": "Rivington",
    "lat": 53.625556,
    "lng": -2.514722,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Winter_Hill_transmitting_station"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "antennaHeightMeters": 309.5,
      "operatingStatus": "active",
      "facilityDescription": "The Winter Hill transmitting station is a broadcasting and telecommunications site on Winter Hill, at the south eastern boundary of the Borough of Chorley, Lancashire, England, and above Bolton. It is owned and…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Winterhillmast.jpg/500px-Winterhillmast.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q8026260",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-gb-bilsdale-transmitting-station",
    "countryCode": "GB",
    "continent": "Europe",
    "region": "GB",
    "originalName": "Bilsdale transmitting station",
    "englishName": "Bilsdale transmitting station",
    "localizedNames": {
      "en": "Bilsdale transmitting station"
    },
    "lat": 54.358611,
    "lng": -1.150278,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Bilsdale_transmitting_station"
    ],
    "details": {
      "facilityType": "radio-mast",
      "antennaHeightMeters": 306,
      "yearBuilt": 1969,
      "operatingStatus": "active",
      "facilityDescription": "The Bilsdale transmitting station is a broadcasting and telecommunications facility, located at Bilsdale West Moor above Bilsdale, close to Helmsley, North Yorkshire, England. The original facility included a guyed…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Bilsdale_Transmitter_August_2020.jpg/500px-Bilsdale_Transmitter_August_2020.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q4913590",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-gb-wenvoe-transmitting-station",
    "countryCode": "GB",
    "continent": "Europe",
    "region": "Vale of Glamorgan",
    "originalName": "Wenvoe transmitting station",
    "englishName": "Wenvoe transmitting station",
    "localizedNames": {
      "en": "Wenvoe transmitting station",
      "ja": "ウェンボエ送信所"
    },
    "locality": "Vale of Glamorgan",
    "lat": 51.459167,
    "lng": -3.281667,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Wenvoe_transmitting_station"
    ],
    "details": {
      "facilityType": "radio-mast",
      "antennaHeightMeters": 260.7,
      "owner": "Arqiva",
      "yearBuilt": 1985,
      "operatingStatus": "active",
      "facilityDescription": "The Wenvoe transmitting station, officially known as Arqiva Wenvoe, is the main facility for broadcasting and telecommunications for Cardiff and South Wales. It is situated close to the village of Wenvoe in the Vale…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Wenvoe_Transmitting_Station.jpg/500px-Wenvoe_Transmitting_Station.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q7983062",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-gb-black-hill-transmitting-station",
    "countryCode": "GB",
    "continent": "Europe",
    "region": "North Lanarkshire",
    "originalName": "Black Hill transmitting station",
    "englishName": "Black Hill transmitting station",
    "localizedNames": {
      "en": "Black Hill transmitting station",
      "ja": "ブラックヒル送信所"
    },
    "locality": "North Lanarkshire",
    "lat": 55.861944,
    "lng": -3.8725,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Black_Hill_transmitting_station"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "antennaHeightMeters": 306.6,
      "yearBuilt": 1961,
      "operatingStatus": "active",
      "facilityDescription": "The Black Hill transmitting station is a facility for FM and TV broadcasting at Black Hill (grid reference NS828647), on Duntilland Road, Salsburgh, North Lanarkshire, Scotland which is near the town of Airdrie. It…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Black_Hill_transmitter%2C_North_Lanarkshire.jpg/500px-Black_Hill_transmitter%2C_North_Lanarkshire.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q4920944",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-gb-wrotham-transmitting-station",
    "countryCode": "GB",
    "continent": "Europe",
    "region": "Kent",
    "originalName": "Wrotham transmitting station",
    "englishName": "Wrotham transmitting station",
    "localizedNames": {
      "en": "Wrotham transmitting station"
    },
    "locality": "Kent",
    "lat": 51.320727,
    "lng": 0.287788,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Wrotham_transmitting_station"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "structureHeightMeters": 176.6,
      "antennaHeightMeters": 176.6,
      "yearBuilt": 1951,
      "operatingStatus": "active",
      "facilityDescription": "The Wrotham transmitting station is located on the North Downs, close to the village of Wrotham in Kent, England and just north of the M20 motorway. Its National Grid Reference is TQ595604.",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/b/ba/Wrotham_Radio_Mast_-_geograph.org.uk_-_22600.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "wikidataId": "Q8038700",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-fr-eiffel-tower",
    "countryCode": "FR",
    "continent": "Europe",
    "region": "7th arrondissement of Paris",
    "originalName": "Eiffel Tower",
    "englishName": "Eiffel Tower",
    "localizedNames": {
      "ko": "에펠탑",
      "en": "Eiffel Tower",
      "ja": "エッフェル塔",
      "zhCN": "埃菲尔铁塔",
      "de": "Eiffelturm"
    },
    "locality": "7th arrondissement of Paris",
    "lat": 48.858222,
    "lng": 2.2945,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Eiffel_Tower"
    ],
    "details": {
      "facilityType": "broadcast-tower",
      "structureHeightMeters": 300,
      "antennaHeightMeters": 330,
      "structureType": "Observation tower, Broadcasting tower",
      "operator": "(SETE)",
      "owner": "City of Paris, France",
      "yearBuilt": 1887,
      "operatingStatus": "active",
      "facilityDescription": "The Eiffel Tower ( EYE-fəl; French: Tour Eiffel [tuʁ ɛfɛl] ) is a lattice tower on the Champ de Mars in Paris, France. It is named after the engineer Gustave Eiffel, whose company designed and built the tower from…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg/500px-Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "https://www.toureiffel.paris",
      "wikidataId": "Q243",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-fr-pic-du-midi-de-bigorre",
    "countryCode": "FR",
    "continent": "Europe",
    "region": "Bagnères-de-Bigorre",
    "originalName": "Pic du Midi de Bigorre",
    "englishName": "Pic du Midi de Bigorre",
    "localizedNames": {
      "ko": "피크 뒤 미디 드 비고르",
      "en": "Pic du Midi de Bigorre",
      "ja": "ピク・デュ・ミディ",
      "zhCN": "南比戈尔峰",
      "zhTW": "南比戈爾峰",
      "de": "Pic du Midi de Bigorre"
    },
    "locality": "Bagnères-de-Bigorre",
    "lat": 42.936389,
    "lng": 0.142778,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Pic_du_Midi_de_Bigorre"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "elevationMeters": 2877,
      "operatingStatus": "active",
      "facilityDescription": "The Pic du Midi de Bigorre (Occitan: Pica del Mèdia de Bigòrra) or simply the Pic du Midi (elevation 2,877 m (9,439 ft)) is a mountain in the French Pyrenees. It is the site of the Pic du Midi Observatory.",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/2/22/Pic_du_Midi_du_Bigorre.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "officialWebsite": "https://www.picdumidi.com/fr",
      "wikidataId": "Q1139060",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-it-monte-penice",
    "countryCode": "IT",
    "continent": "Europe",
    "region": "Province of Pavia",
    "originalName": "Monte Penice",
    "englishName": "Monte Penice",
    "localizedNames": {
      "en": "Monte Penice"
    },
    "locality": "Province of Pavia",
    "lat": 44.784444,
    "lng": 9.316944,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Monte_Penice"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "elevationMeters": 1460,
      "operatingStatus": "active",
      "facilityDescription": "Monte Penice is a mountain of Lombardy and Emilia-Romagna in Italy. It has an elevation of 1,460 metres (4,790 ft) above sea level and belongs to the Ligurian Apennines.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Vetta_del_penice.jpg/500px-Vetta_del_penice.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1089692",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-it-vatican-radio",
    "countryCode": "IT",
    "continent": "Europe",
    "region": "Vatican City",
    "originalName": "Vatican Radio",
    "englishName": "Vatican Radio",
    "localizedNames": {
      "ko": "바티칸 라디오",
      "en": "Vatican Radio",
      "ja": "バチカン放送",
      "zhCN": "梵蒂冈广播电台",
      "zhTW": "梵蒂岡廣播電台",
      "de": "Radio Vatikan"
    },
    "locality": "Vatican City",
    "lat": 41.9039,
    "lng": 12.4503,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Vatican_Radio"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "owner": "Dicastery for Communication of the Roman Curia",
      "yearBuilt": 1931,
      "operatingStatus": "active",
      "facilityDescription": "Vatican Radio (Italian: Radio Vaticana; Latin: Statio Radiophonica Vaticana) is the official broadcasting service of Vatican City. Established in 1931 by Guglielmo Marconi, today its programs are offered in 47…",
      "officialWebsite": "https://www.vaticannews.va/it/epg.html",
      "wikidataId": "Q680634",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-es-torrespana",
    "countryCode": "ES",
    "continent": "Europe",
    "region": "Madrid",
    "originalName": "Torrespaña",
    "englishName": "Torrespaña",
    "localizedNames": {
      "en": "Torrespaña",
      "de": "Torrespaña"
    },
    "locality": "Madrid",
    "lat": 40.420512,
    "lng": -3.664196,
    "coordinateAccuracy": "exact",
    "coordinateSource": "Wikidata (P625)",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Torrespa%C3%B1a"
    ],
    "details": {
      "facilityType": "broadcast-tower",
      "structureHeightMeters": 232,
      "structureType": "Broadcast tower",
      "owner": "Cellnex",
      "yearBuilt": 1982,
      "operatingStatus": "active",
      "facilityDescription": "Torrespaña is a 232 m (761.15 ft) high reinforced concrete freestanding broadcasting tower in Madrid, Spain. It is the central and main transmission node of the terrestrial television and radio networks in the…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Torrespa%C3%B1a_Seg%C3%BAn_la_perspectiva.jpg/500px-Torrespa%C3%B1a_Seg%C3%BAn_la_perspectiva.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q989733",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-es-torre-de-collserola",
    "countryCode": "ES",
    "continent": "Europe",
    "region": "Vallvidrera, el Tibidabo i les Planes",
    "originalName": "Torre de Collserola",
    "englishName": "Torre de Collserola",
    "localizedNames": {
      "ko": "콜세롤라 타워",
      "en": "Torre de Collserola",
      "ja": "バルセロナタワー",
      "de": "Torre de Collserola"
    },
    "address": "Camí de Vallvidrera al Tibidabo",
    "locality": "Vallvidrera, el Tibidabo i les Planes",
    "lat": 41.417222,
    "lng": 2.114167,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Torre_de_Collserola"
    ],
    "details": {
      "facilityType": "television-broadcast-tower",
      "structureHeightMeters": 288.4,
      "structureType": "Television tower, observation tower",
      "owner": "Cellnex Telecom",
      "operatingStatus": "active",
      "facilityDescription": "Torre de Collserola (Catalan pronunciation: [ˈtorə ðə ˌkɔʎsəˈɾɔlə]) is a uniquely designed tower located on the Tibidabo hill in the Serra de Collserola, in Barcelona, Catalonia, Spain. It was designed by the…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Torre_de_Collserola_2013.jpg/500px-Torre_de_Collserola_2013.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "http://www.torredecollserola.com/",
      "wikidataId": "Q1147977",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-se-kaknastornet",
    "countryCode": "SE",
    "continent": "Europe",
    "region": "Stockholm Municipality",
    "originalName": "Kaknästornet",
    "englishName": "Kaknästornet",
    "localizedNames": {
      "en": "Kaknästornet",
      "de": "Kaknästurm"
    },
    "locality": "Stockholm Municipality",
    "lat": 59.335,
    "lng": 18.126389,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Kakn%C3%A4stornet"
    ],
    "details": {
      "facilityType": "broadcast-tower",
      "structureHeightMeters": 155,
      "structureType": "Telecommunications tower",
      "operator": "Teracom",
      "owner": "Teracom",
      "yearBuilt": 1967,
      "operatingStatus": "active",
      "facilityDescription": "The Kaknäs tower (Swedish: Kaknästornet) is a telecommunications tower located at Ladugårdsgärdet in Stockholm, Sweden. The tower is a major hub of Swedish television, radio and satellite broadcasts.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Kakn%C3%A4stornet_2008x.jpg/500px-Kakn%C3%A4stornet_2008x.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "https://www.teracom.se/om-teracom/kaknastornet/",
      "wikidataId": "Q1721899",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-se-motala-longwave-transmitter",
    "countryCode": "SE",
    "continent": "Europe",
    "region": "Motala Municipality",
    "originalName": "Motala longwave transmitter",
    "englishName": "Motala longwave transmitter",
    "localizedNames": {
      "en": "Motala longwave transmitter"
    },
    "locality": "Motala Municipality",
    "lat": 58.545556,
    "lng": 15.042778,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Motala_longwave_transmitter"
    ],
    "details": {
      "facilityType": "longwave-transmitter",
      "yearBuilt": 1927,
      "operatingStatus": "active",
      "facilityDescription": "The Motala longwave transmitter (Swedish: Motala långvågsstation) is a longwave broadcasting station, established in 1927 in Motala, Sweden. Its aerial is of the T-type spun between two free standing steel framework…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Long_wave_radio_station_001_Motala_Sweden.JPG/500px-Long_wave_radio_station_001_Motala_Sweden.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q15256533",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-no-tryvannstarnet",
    "countryCode": "NO",
    "continent": "Europe",
    "region": "Oslo Municipality",
    "originalName": "Tryvannstårnet",
    "englishName": "Tryvannstårnet",
    "localizedNames": {
      "en": "Tryvannstårnet",
      "de": "Tryvannstårnet"
    },
    "locality": "Oslo Municipality",
    "lat": 59.988333,
    "lng": 10.667778,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Tryvannst%C3%A5rnet"
    ],
    "details": {
      "facilityType": "broadcast-tower",
      "structureHeightMeters": 118,
      "elevationMeters": 529,
      "owner": "Christian Ringnes",
      "yearBuilt": 1962,
      "operatingStatus": "active",
      "facilityDescription": "Tryvannstårnet (the Tryvann tower) is an 118-metre (387 feet) tall broadcasting tower near Oslo, located 529 metres (1,736 feet) above mean sea level on the summit of Tryvannshøyden hill overlooking lake Tryvann.…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Tryvannst%C3%A5rnet-070210.jpg/500px-Tryvannst%C3%A5rnet-070210.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1415884",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-no-ing-y-radio-transmitter",
    "countryCode": "NO",
    "continent": "Europe",
    "region": "Måsøy Municipality",
    "originalName": "Ingøy radio transmitter",
    "englishName": "Ingøy radio transmitter",
    "localizedNames": {
      "en": "Ingøy radio transmitter"
    },
    "locality": "Måsøy Municipality",
    "lat": 71.071667,
    "lng": 24.087222,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Ing%C3%B8y_radio_transmitter"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "yearBuilt": 2000,
      "yearDecommissioned": 2025,
      "operatingStatus": "historical",
      "facilityDescription": "The Ingøy radio transmitter was a longwave transmitter of the Norwegian Broadcasting Corporation located in the far north of the country. It broadcast on a frequency of in the longwave band and with a power of 100…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Ingoy_mast.jpg/500px-Ingoy_mast.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q3588197",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-fi-nasinneula-tower",
    "countryCode": "FI",
    "continent": "Europe",
    "region": "Tampere",
    "originalName": "Näsinneula tower",
    "englishName": "Näsinneula tower",
    "localizedNames": {
      "en": "Näsinneula tower",
      "ja": "ネシンネウラ・タワー",
      "de": "Näsinneula"
    },
    "locality": "Tampere",
    "lat": 61.505,
    "lng": 23.743333,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/N%C3%A4sinneula"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "structureHeightMeters": 168,
      "antennaHeightMeters": 167.9,
      "elevationMeters": 112,
      "structureType": "Observation, communication, restaurant",
      "yearBuilt": 1971,
      "operatingStatus": "active",
      "facilityDescription": "Näsinneula (Finnish: [ˈnæsinˌneu̯lɑ]; lit. 'the Needle of Näsi') is an observation tower in Tampere, Finland, overseeing Lake Näsijärvi. It was built in 1970–1971 and was designed by Pekka Ilveskoski.",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/f/f6/N%C3%A4sinneula2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "wikidataId": "Q1190334",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-cz-zizkov-television-tower",
    "countryCode": "CZ",
    "continent": "Europe",
    "region": "Žižkov",
    "originalName": "Žižkov Television Tower",
    "englishName": "Žižkov Television Tower",
    "localizedNames": {
      "ko": "지슈코프 텔레비전 타워",
      "en": "Žižkov Television Tower",
      "ja": "ジシュコフ・テレビ塔",
      "de": "Prager Fernsehturm"
    },
    "locality": "Žižkov",
    "lat": 50.080833,
    "lng": 14.451389,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/%C5%BDi%C5%BEkov_Television_Tower"
    ],
    "details": {
      "facilityType": "television-broadcast-tower",
      "structureHeightMeters": 216,
      "antennaHeightMeters": 216,
      "elevationMeters": 258,
      "owner": "České Radiokomunikace",
      "yearBuilt": 1992,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Prague_NZ7_0367_%2844311730795%29.jpg/500px-Prague_NZ7_0367_%2844311730795%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1413217",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-cz-jested-tower",
    "countryCode": "CZ",
    "continent": "Europe",
    "region": "Horní Hanychov",
    "originalName": "Ještěd Tower",
    "englishName": "Ještěd Tower",
    "localizedNames": {
      "en": "Ještěd Tower",
      "de": "Fernsehturm Ještěd"
    },
    "locality": "Horní Hanychov",
    "lat": 50.732222,
    "lng": 14.985278,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Je%C5%A1t%C4%9Bd_Tower"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "structureHeightMeters": 94,
      "elevationMeters": 1012,
      "owner": "České Radiokomunikace",
      "yearBuilt": 1901,
      "operatingStatus": "active",
      "facilityDescription": "Ještěd Tower (Czech: Hotel a televizní vysílač na Ještědu) is a television transmitter on top of Mount Ještěd near Liberec in the Czech Republic. Measuring 94 m (308 ft), it is made of reinforced concrete shaped in a…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Jested_002.JPG/500px-Jested_002.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "http://www.jested.cz",
      "wikidataId": "Q1129608",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-ua-kyiv-tv-tower",
    "countryCode": "UA",
    "continent": "Europe",
    "region": "Kyiv",
    "originalName": "Kyiv TV Tower",
    "englishName": "Kyiv TV Tower",
    "localizedNames": {
      "ko": "키예프 TV타워",
      "en": "Kyiv TV Tower",
      "ja": "キエフテレビ塔",
      "de": "Fernsehturm Kiew"
    },
    "locality": "Kyiv",
    "lat": 50.471111,
    "lng": 30.453333,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Kyiv_TV_Tower"
    ],
    "details": {
      "facilityType": "television-broadcast-tower",
      "structureHeightMeters": 385,
      "structureType": "Steel lattice television tower",
      "yearBuilt": 1973,
      "operatingStatus": "active",
      "facilityDescription": "The Kyiv TV Tower (Ukrainian: Київська телевежа, romanized: Kyivska televezha) is a 385 m-high (1,263 ft) lattice metal tower on Oranzhereina Street, Kyiv, Ukraine, and is the tallest structure in the country. The…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/%D0%9A%D0%B8%D0%B5%D0%B2%D1%81%D0%BA%D0%B0%D1%8F_%D1%82%D0%B5%D0%BB%D0%B5%D0%B1%D0%B0%D1%88%D0%BD%D1%8F.JPG/500px-%D0%9A%D0%B8%D0%B5%D0%B2%D1%81%D0%BA%D0%B0%D1%8F_%D1%82%D0%B5%D0%BB%D0%B5%D0%B1%D0%B0%D1%88%D0%BD%D1%8F.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1369185",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-ua-tv-tower-vinnytsia",
    "countryCode": "UA",
    "continent": "Europe",
    "region": "Vinnytsia",
    "originalName": "TV Tower Vinnytsia",
    "englishName": "TV Tower Vinnytsia",
    "localizedNames": {
      "en": "TV Tower Vinnytsia",
      "zhCN": "文尼察电视塔",
      "zhTW": "文尼察電視塔",
      "de": "Sendemast Winnyzja"
    },
    "locality": "Vinnytsia",
    "lat": 49.241678,
    "lng": 28.423681,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Vinnytsia_TV_Mast"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "operatingStatus": "active",
      "facilityDescription": "The Vinnytsia TV Mast (Ukrainian: Вінницька телевежа, romanized: Vinnyts'ka televezha) is a 354-metre, 1161 ft high guyed steel tube mast, used for FM and TV transmission, in Vinnytsia, Ukraine. A special feature of…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/TV-Tower_Vinnytsya.jpg/500px-TV-Tower_Vinnytsya.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q938862",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-ua-kharkiv-tv-tower",
    "countryCode": "UA",
    "continent": "Europe",
    "region": "Kharkiv",
    "originalName": "Kharkiv TV Tower",
    "englishName": "Kharkiv TV Tower",
    "localizedNames": {
      "en": "Kharkiv TV Tower",
      "de": "Fernsehturm Charkiw"
    },
    "locality": "Kharkiv",
    "lat": 50.043611,
    "lng": 36.235278,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Kharkiv_TV_Tower"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureType": "Steel lattice television tower",
      "yearBuilt": 1981,
      "operatingStatus": "active",
      "facilityDescription": "Kharkiv Television Tower (Ukrainian: Харківська телевізійна вежа, romanized: Kharkivska televiziina vezha), most commonly known as the Kharkiv TV Tower…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Kharkov_TV_tower.jpg/500px-Kharkov_TV_tower.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q6400703",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-us-empire-state-building",
    "countryCode": "US",
    "continent": "North America",
    "region": "Manhattan",
    "originalName": "Empire State Building",
    "englishName": "Empire State Building",
    "localizedNames": {
      "ko": "엠파이어 스테이트 빌딩",
      "en": "Empire State Building",
      "ja": "エンパイア・ステート・ビルディング",
      "zhCN": "帝国大厦",
      "zhTW": "帝國大廈",
      "de": "Empire State Building"
    },
    "locality": "Manhattan",
    "lat": 40.7483,
    "lng": -73.9856,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Empire_State_Building"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "structureHeightMeters": 453,
      "structureType": "Office building; observation decks",
      "owner": "Empire State Realty Trust",
      "yearBuilt": 1931,
      "operatingStatus": "active",
      "facilityDescription": "The Empire State Building is a 102-story, supertall skyscraper in the Midtown South neighborhood of Manhattan, New York City, United States. The building was designed in the Art Deco style by Shreve, Lamb & Harmon…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Empire_State_Building_%28aerial_view%29.jpg/500px-Empire_State_Building_%28aerial_view%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "https://www.esbnyc.com/",
      "wikidataId": "Q9188",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-us-sutro-tower",
    "countryCode": "US",
    "continent": "North America",
    "region": "San Francisco",
    "originalName": "Sutro Tower",
    "englishName": "Sutro Tower",
    "localizedNames": {
      "en": "Sutro Tower",
      "ja": "電波塔",
      "de": "Sutro Tower"
    },
    "locality": "San Francisco",
    "lat": 37.75523,
    "lng": -122.45284,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Sutro_Tower"
    ],
    "details": {
      "facilityType": "radio-mast",
      "antennaHeightMeters": 297.8,
      "elevationMeters": 834,
      "structureType": "Radio mast",
      "operator": "Sutro Tower, Inc",
      "owner": "Sutro Tower, Inc.",
      "yearBuilt": 1973,
      "operatingStatus": "active",
      "facilityDescription": "Sutro Tower is a unique three-legged 297.8 m (977 ft) tall TV and radio lattice tower located on the West Side of San Francisco, California. Rising from a hill between Twin Peaks and Mount Sutro near Clarendon…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Sutro_Tower_from_Grandview.jpg/500px-Sutro_Tower_from_Grandview.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "https://www.sutrotower.com/",
      "wikidataId": "Q650097",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-us-kvly-tv-mast",
    "countryCode": "US",
    "continent": "North America",
    "region": "Blanchard",
    "originalName": "KVLY-TV mast",
    "englishName": "KVLY-TV mast",
    "localizedNames": {
      "en": "KVLY-TV mast",
      "ja": "KVLY-TV塔",
      "zhCN": "KVLY电视塔",
      "zhTW": "KVLY電視塔",
      "de": "KVLY-Mast"
    },
    "locality": "Blanchard",
    "lat": 47.342222,
    "lng": -97.289167,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/KVLY-TV_mast"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "structureHeightMeters": 605.6,
      "structureType": "TV transmission tower (effective radiated power = 316 kW)",
      "owner": "Gray Media",
      "yearBuilt": 1963,
      "operatingStatus": "active",
      "facilityDescription": "The KVLY-TV mast (formerly the KTHI-TV mast) is a television-transmitting mast in Blanchard, North Dakota. It is used by Fargo station KVLY-TV (channel 11) and KXJB-LD's Argusville/Valley City/Mayville translator…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/KVLY-TV_mast.jpg/500px-KVLY-TV_mast.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1120886",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-us-krdk-tv-mast",
    "countryCode": "US",
    "continent": "North America",
    "region": "Traill County",
    "originalName": "KRDK-TV mast",
    "englishName": "KRDK-TV mast",
    "localizedNames": {
      "en": "KRDK-TV mast",
      "ja": "KXJB-TV塔",
      "zhCN": "KXJB电视塔",
      "zhTW": "KXJB電視塔",
      "de": "KXJB-TV-Mast"
    },
    "locality": "Traill County",
    "lat": 47.27915,
    "lng": -97.34042,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/KRDK-TV_mast"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "structureHeightMeters": 627.8,
      "structureType": "TV transmission tower (effective radiated power = 285 kW)",
      "owner": "Parker Broadcasting of Dakota, LLC",
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/KXJBfrombase.jpeg/500px-KXJBfrombase.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q354380",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-us-wwv",
    "countryCode": "US",
    "continent": "North America",
    "region": "Fort Collins",
    "originalName": "WWV",
    "englishName": "WWV",
    "localizedNames": {
      "en": "WWV",
      "ja": "米国標準電波局",
      "de": "WWV"
    },
    "locality": "Fort Collins",
    "lat": 40.679722,
    "lng": -105.0425,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/WWV_(radio_station)"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "operatingStatus": "active",
      "facilityDescription": "WWV is a shortwave (\"high frequency\" or HF) radio station, located near Fort Collins, Colorado. It has broadcast a continuous time signal since 1945, and implements United States government frequency standards, with…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/WWV_building.jpg/500px-WWV_building.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q753499",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-us-wwvh",
    "countryCode": "US",
    "continent": "North America",
    "region": "Hawaii",
    "originalName": "WWVH",
    "englishName": "WWVH",
    "localizedNames": {
      "en": "WWVH",
      "ja": "WWVH",
      "de": "WWVH"
    },
    "locality": "Hawaii",
    "lat": 21.987778,
    "lng": -159.763056,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/WWVH"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "operatingStatus": "active",
      "facilityDescription": "WWVH is the callsign of the U.S. National Institute of Standards and Technology's shortwave radio time signal station located at the Pacific Missile Range Facility Barking Sands, in Kekaha, on the island of Kauai in…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/WWVH_antenna_field.jpg/500px-WWVH_antenna_field.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q14479567",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-us-wrmi",
    "countryCode": "US",
    "continent": "North America",
    "region": "Florida",
    "originalName": "WRMI",
    "englishName": "WRMI",
    "localizedNames": {
      "en": "WRMI",
      "ja": "マイアミ国際放送",
      "de": "Radio Miami International"
    },
    "locality": "Florida",
    "lat": 27.458333,
    "lng": -80.933333,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/WRMI"
    ],
    "details": {
      "facilityType": "international-broadcast-facility",
      "owner": "Radio Miami International, Inc.",
      "operatingStatus": "active",
      "facilityDescription": "WRMI (Radio Miami International) is a shortwave radio station broadcasting from Okeechobee, Florida, United States. WRMI is a commercial radio station that sells airtime to businesses and organizations.",
      "officialWebsite": "http://www.wrmi.net/",
      "wikidataId": "Q3564785",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-us-wsm",
    "countryCode": "US",
    "continent": "North America",
    "region": "Tennessee",
    "originalName": "WSM",
    "englishName": "WSM",
    "localizedNames": {
      "en": "WSM",
      "ja": "WSM",
      "zhCN": "WSM调幅广播电台",
      "zhTW": "WSM調幅廣播電臺",
      "de": "WSM"
    },
    "locality": "Tennessee",
    "lat": 35.998167,
    "lng": -86.790861,
    "coordinateAccuracy": "exact",
    "coordinateSource": "Wikidata (P625)",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/WSM_(AM)"
    ],
    "details": {
      "facilityType": "mediumwave-transmitter",
      "owner": "Ryman Hospitality Properties",
      "yearBuilt": 1925,
      "operatingStatus": "active",
      "facilityDescription": "WSM is a commercial AM radio station, located in Nashville, Tennessee. It broadcasts a country music format (with classic country and Americana leanings) and is known as the home of the Grand Ole Opry, the world's…",
      "officialWebsite": "http://www.wsmonline.com",
      "wikidataId": "Q7955790",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-us-wlw",
    "countryCode": "US",
    "continent": "North America",
    "region": "Cincinnati",
    "originalName": "WLW",
    "englishName": "WLW",
    "localizedNames": {
      "en": "WLW",
      "de": "WLW"
    },
    "locality": "Cincinnati",
    "lat": 39.353111,
    "lng": -84.325111,
    "coordinateAccuracy": "exact",
    "coordinateSource": "Wikidata (P625)",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/WLW"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "owner": "아이하트미디어",
      "yearBuilt": 1922,
      "operatingStatus": "active",
      "facilityDescription": "WLW may refer to:",
      "officialWebsite": "https://700wlw.iheart.com/",
      "wikidataId": "Q1698486",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-us-mount-wilson",
    "countryCode": "US",
    "continent": "North America",
    "region": "California",
    "originalName": "Mount Wilson",
    "englishName": "Mount Wilson",
    "localizedNames": {
      "en": "Mount Wilson",
      "ja": "ウィルソン山",
      "zhCN": "威尔逊山",
      "zhTW": "威爾遜山"
    },
    "locality": "California",
    "lat": 34.223759,
    "lng": -118.061645,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Mount_Wilson_(California)"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "elevationMeters": 1741,
      "operatingStatus": "active",
      "facilityDescription": "Mount Wilson is at the peak of the San Gabriel Mountains, located within the San Gabriel Mountains National Monument and Angeles National Forest in Los Angeles County, California. With only minor topographical…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Mtwilson_ca.jpg/500px-Mtwilson_ca.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q3119066",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-ca-cn-tower",
    "countryCode": "CA",
    "continent": "North America",
    "region": "Toronto",
    "originalName": "CN Tower",
    "englishName": "CN Tower",
    "localizedNames": {
      "ko": "CN 타워",
      "en": "CN Tower",
      "ja": "CNタワー",
      "zhCN": "加拿大国家电视塔",
      "zhTW": "加拿大國家電視塔",
      "de": "CN Tower"
    },
    "locality": "Toronto",
    "lat": 43.642556,
    "lng": -79.387083,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/CN_Tower"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "structureHeightMeters": 553.3,
      "structureType": "Mixed use:, Observation, telecommunications, attraction, restaurant",
      "owner": "Canada Lands Company",
      "yearBuilt": 1976,
      "operatingStatus": "active",
      "facilityDescription": "The CN Tower (French: Tour CN) is a 553.3-metre-high (1,815.3 ft) communications and observation tower in Toronto, Ontario, Canada. Completed in 1976, it is located in downtown Toronto, built on the former Railway Lands.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/CN_Tower_logo.svg/500px-CN_Tower_logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "http://www.cntower.ca/",
      "wikidataId": "Q134883",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-ca-mount-royal",
    "countryCode": "CA",
    "continent": "North America",
    "region": "Urban agglomeration of Montreal",
    "originalName": "Mount Royal",
    "englishName": "Mount Royal",
    "localizedNames": {
      "en": "Mount Royal",
      "ja": "モン・ロワイヤル公園",
      "zhCN": "皇家山",
      "zhTW": "皇家山",
      "de": "Mont Royal"
    },
    "locality": "Urban agglomeration of Montreal",
    "lat": 45.506389,
    "lng": -73.588889,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Mount_Royal"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "elevationMeters": 233,
      "structureType": "Intrusive stock",
      "yearBuilt": 1876,
      "operatingStatus": "active",
      "facilityDescription": "Mount Royal (French: Mont Royal, IPA: [mɔ̃ ʁwajal]) is a mountain in the city of Montreal, immediately west of Downtown Montreal, Quebec, Canada. It serves as Montreal's eponym.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Le_Plateau-Mont-Royal_-_Mont-Royal.jpg/500px-Le_Plateau-Mont-Royal_-_Mont-Royal.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1757764",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-ca-ckcx-sw",
    "countryCode": "CA",
    "continent": "North America",
    "region": "New Brunswick",
    "originalName": "CKCX-SW",
    "englishName": "CKCX-SW",
    "localizedNames": {
      "en": "CKCX-SW"
    },
    "locality": "New Brunswick",
    "lat": 45.8924,
    "lng": -64.3212,
    "coordinateAccuracy": "exact",
    "coordinateSource": "Wikidata (P625)",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/CKCX"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "owner": "Canadian Broadcasting Corporation",
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/RCI_Tantramar.jpg/500px-RCI_Tantramar.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q5012329",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-ca-chu",
    "countryCode": "CA",
    "continent": "North America",
    "region": "Ontario",
    "originalName": "CHU",
    "englishName": "CHU",
    "localizedNames": {
      "en": "CHU",
      "de": "CHU"
    },
    "locality": "Ontario",
    "lat": 45.2964,
    "lng": -75.7561,
    "coordinateAccuracy": "exact",
    "coordinateSource": "Wikidata (P625)",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/CHU_(radio_station)"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "owner": "National Research Council of Canada",
      "yearBuilt": 1923,
      "yearDecommissioned": 2026,
      "operatingStatus": "historical",
      "facilityDescription": "CHU was the call sign of a Canadian shortwave time signal radio station that was operated by the Institute for National Measurement Standards of the National Research Council. CHU's signal was used for continuous…",
      "officialWebsite": "http://www.nrc-cnrc.gc.ca/eng/services/time/short_wave.html",
      "wikidataId": "Q1023658",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-mx-torre-latinoamericana",
    "countryCode": "MX",
    "continent": "North America",
    "region": "Cuauhtémoc",
    "originalName": "Torre Latinoamericana",
    "englishName": "Torre Latinoamericana",
    "localizedNames": {
      "en": "Torre Latinoamericana",
      "ja": "ラテンアメリカ・タワー",
      "de": "Torre Latinoamericana"
    },
    "locality": "Cuauhtémoc",
    "lat": 19.433889,
    "lng": -99.140556,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Torre_Latinoamericana"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "structureHeightMeters": 166,
      "antennaHeightMeters": 182,
      "structureType": "Office",
      "owner": "La Latinoamericana Seguros S.A",
      "yearBuilt": 1956,
      "operatingStatus": "active",
      "facilityDescription": "The Torre Latinoamericana (English: Latin American Tower) is a skyscraper in downtown Mexico City. Its central location, height (166 m; 545 ft), and history make it one of the city's most important landmarks.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Mexico_df_-_Torre_Latinoamerica.jpg/500px-Mexico_df_-_Torre_Latinoamerica.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q947870",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-mx-cerro-del-chiquihuite",
    "countryCode": "MX",
    "continent": "North America",
    "region": "Mexico City",
    "originalName": "Cerro del Chiquihuite",
    "englishName": "Cerro del Chiquihuite",
    "localizedNames": {
      "en": "Cerro del Chiquihuite"
    },
    "locality": "Mexico City",
    "lat": 19.532778,
    "lng": -99.130556,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Cerro_del_Chiquihuite"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "elevationMeters": 2730,
      "operatingStatus": "active",
      "facilityDescription": "Cerro del Chiquihuite (Chiquihuite Hill) is a hill located in the north of Mexico City, in the borough of Gustavo A. Madero and bordering the municipality of Tlalnepantla de Baz in the State of Mexico. The hill has a…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Cerro_del_Chuiquihuite_-_Panorama.JPG/500px-Cerro_del_Chuiquihuite_-_Panorama.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q5763414",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-br-brasilia-tv-tower",
    "countryCode": "BR",
    "continent": "South America",
    "region": "Brasília",
    "originalName": "Brasilia TV Tower",
    "englishName": "Brasilia TV Tower",
    "localizedNames": {
      "en": "Brasilia TV Tower",
      "ja": "ブラジリアテレビ塔",
      "de": "Fernsehturm Brasília"
    },
    "locality": "Brasília",
    "lat": -15.790499,
    "lng": -47.892977,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Bras%C3%ADlia_TV_Tower"
    ],
    "details": {
      "facilityType": "combined-broadcast-tower",
      "structureHeightMeters": 224,
      "structureType": "Observation tower",
      "owner": "Government of the Federal District",
      "yearBuilt": 1965,
      "operatingStatus": "active",
      "facilityDescription": "The Brasília TV Tower (Portuguese: Torre de TV de Brasília) is a radio and television transmission tower built in Brasília and inaugurated in 1967 with a height of 224 meters. It is located at the Monumental Axis, in…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Torre_de_TV_de_Bras%C3%ADlia_-_DSC00092.JPG/500px-Torre_de_TV_de_Bras%C3%ADlia_-_DSC00092.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1270936",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-br-brasilia-digital-tv-tower",
    "countryCode": "BR",
    "continent": "South America",
    "region": "Lago Norte",
    "originalName": "Brasilia Digital TV Tower",
    "englishName": "Brasilia Digital TV Tower",
    "localizedNames": {
      "en": "Brasilia Digital TV Tower",
      "de": "Neuer Fernsehturm Brasília"
    },
    "locality": "Lago Norte",
    "lat": -15.699444,
    "lng": -47.829722,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Bras%C3%ADlia_Digital_TV_Tower"
    ],
    "details": {
      "facilityType": "television-broadcast-tower",
      "antennaHeightMeters": 180,
      "structureType": "observation, telecommunications, attraction, restaurant",
      "yearBuilt": 2012,
      "operatingStatus": "active",
      "facilityDescription": "The Brasília Digital TV Tower (Portuguese: Torre de TV Digital de Brasília) is a broadcast tower which made digital television signal available for the whole Federal District and surroundings. It is also known as the…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Torre_de_TV_Digital.JPG/500px-Torre_de_TV_Digital.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q627859",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-br-pico-do-jaragua",
    "countryCode": "BR",
    "continent": "South America",
    "region": "São Paulo",
    "originalName": "Pico do Jaraguá",
    "englishName": "Pico do Jaraguá",
    "localizedNames": {
      "en": "Pico do Jaraguá",
      "ja": "ジャラグア山"
    },
    "locality": "São Paulo",
    "lat": -23.458333,
    "lng": -46.765278,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Pico_do_Jaragu%C3%A1"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "elevationMeters": 1135,
      "operatingStatus": "active",
      "facilityDescription": "Pico do Jaraguá (Jaraguá Peak) is the highest mountain in the Brazilian city of São Paulo, at 1135 metres above sea level, located at the Serra da Cantareira. Jaraguá means Lord of the Valley in Tupi.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Pico_do_Jaragu%C3%A1_-_1135_m%2C_ponto_mais_alto_da_metr%C3%B3pole_de_S%C3%A3o_Paulo%2C_SP%2C_visto_da_Rodovia_dos_Bandeirantes_-_panoramio.jpg/500px-Pico_do_Jaragu%C3%A1_-_1135_m%2C_ponto_mais_alto_da_metr%C3%B3pole_de_S%C3%A3o_Paulo%2C_SP%2C_visto_da_Rodovia_dos_Bandeirantes_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q2500246",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-ar-torre-espacial",
    "countryCode": "AR",
    "continent": "South America",
    "region": "Buenos Aires",
    "originalName": "Torre Espacial",
    "englishName": "Torre Espacial",
    "localizedNames": {
      "en": "Torre Espacial",
      "de": "Torre Espacial"
    },
    "locality": "Buenos Aires",
    "lat": -34.6725,
    "lng": -58.449722,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Torre_Espacial"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "structureHeightMeters": 200,
      "structureType": "Observation tower",
      "yearBuilt": 1981,
      "operatingStatus": "active",
      "facilityDescription": "Torre Espacial, or Torre Interama, is a 200 metres (660 ft) high observation tower in the Villa Soldati section of Buenos Aires, Argentina. The tower was designed and manufactured in Austria by Waagner-Biro, and…",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/5/59/Parque_de_la_Ciudad.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "wikidataId": "Q385090",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-cl-torre-entel",
    "countryCode": "CL",
    "continent": "South America",
    "region": "Santiago",
    "originalName": "Torre Entel",
    "englishName": "Torre Entel",
    "localizedNames": {
      "en": "Torre Entel",
      "de": "Torre Entel"
    },
    "locality": "Santiago",
    "lat": -33.444722,
    "lng": -70.656111,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Torre_Entel"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "owner": "Entel Chile",
      "yearBuilt": 1974,
      "operatingStatus": "active",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/6/6a/Andes_y_Torre_Entel.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "officialWebsite": "https://informacioncorporativa.entel.cl/nuestra-compania",
      "wikidataId": "Q1421270",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-cl-cerro-san-cristobal",
    "countryCode": "CL",
    "continent": "South America",
    "region": "Santiago province",
    "originalName": "Cerro San Cristóbal",
    "englishName": "Cerro San Cristóbal",
    "localizedNames": {
      "en": "Cerro San Cristóbal",
      "ja": "セロ・サン・クリストバル",
      "zhCN": "圣克里斯托瓦尔山",
      "zhTW": "聖克里斯托瓦爾山",
      "de": "Cerro San Cristóbal"
    },
    "locality": "Santiago province",
    "lat": -33.420344,
    "lng": -70.629896,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/San_Crist%C3%B3bal_Hill"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "elevationMeters": 880,
      "operatingStatus": "active",
      "facilityDescription": "San Cristóbal Hill (Spanish: Cerro San Cristóbal, Mapuche: Tupahue) is a hill in northern Santiago, Chile. It rises 880 m AMSL and about 300 m above the rest of Santiago; the peak is the third highest point in the…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/San_Crist%C3%B3bal_altura.jpg/500px-San_Crist%C3%B3bal_altura.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "http://www.parquemet.cl/",
      "wikidataId": "Q181523",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-pe-morro-solar",
    "countryCode": "PE",
    "continent": "South America",
    "region": "Lima",
    "originalName": "Morro Solar",
    "englishName": "Morro Solar",
    "localizedNames": {
      "en": "Morro Solar"
    },
    "locality": "Lima",
    "lat": -12.182,
    "lng": -77.025833,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Morro_Solar"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "elevationMeters": 100,
      "operatingStatus": "active",
      "facilityDescription": "Morro Solar is a headland in Chorrillos District, Lima, Peru. Named after Antonio del Solar, a Spanish encomendero and Conquistador, it is located south of the city, and is best known after the 1881 battle that took…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Morro_Solar.jpg/500px-Morro_Solar.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q6914170",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-au-black-mountain-tower",
    "countryCode": "AU",
    "continent": "Oceania",
    "region": "Australian Capital Territory",
    "originalName": "Black Mountain Tower",
    "englishName": "Black Mountain Tower",
    "localizedNames": {
      "en": "Black Mountain Tower",
      "ja": "ブラック・マウンテン・タワー",
      "de": "Black Mountain Tower"
    },
    "locality": "Australian Capital Territory",
    "lat": -35.2756,
    "lng": 149.0978,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Telstra_Tower"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "structureHeightMeters": 195.2,
      "elevationMeters": 796,
      "structureType": "Observation and communications tower",
      "yearBuilt": 1980,
      "operatingStatus": "active",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Black_Mountain_Telecom_Tower_-_9_%283071722944%29.jpg/500px-Black_Mountain_Telecom_Tower_-_9_%283071722944%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q880443",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-au-gore-hill",
    "countryCode": "AU",
    "continent": "Oceania",
    "region": "New South Wales",
    "originalName": "Gore Hill",
    "englishName": "Gore Hill",
    "localizedNames": {
      "en": "Gore Hill"
    },
    "locality": "New South Wales",
    "lat": -33.81777,
    "lng": 151.18521,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Gore_Hill"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "structureType": "other",
      "operatingStatus": "active",
      "facilityDescription": "Gore Hill is an urban locality on the Lower North Shore of Sydney, New South Wales, Australia. Gore Hill is located within the southern part of the suburb of Artarmon, and the north-west of the suburb of St Leonards.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Gore_hill_gy.jpg/500px-Gore_hill_gy.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q5586114",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-au-mount-dandenong",
    "countryCode": "AU",
    "continent": "Oceania",
    "region": "Victoria",
    "originalName": "Mount Dandenong",
    "englishName": "Mount Dandenong",
    "localizedNames": {
      "en": "Mount Dandenong",
      "ja": "ダンデノン山"
    },
    "locality": "Victoria",
    "lat": -37.827222,
    "lng": 145.352778,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Mount_Dandenong_(Victoria)"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "elevationMeters": 621,
      "operatingStatus": "active",
      "facilityDescription": "Mount Dandenong (Aboriginal Woiwurrung language: Corhanwarrabul) is a mountain that is part of the Dandenong Ranges of the Great Dividing Range, located in the Central District of Victoria, Australia. The mountain…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Mt_Dandenong_from_Mooroolbark.jpg/500px-Mt_Dandenong_from_Mooroolbark.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q16895478",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-au-mount-coot-tha",
    "countryCode": "AU",
    "continent": "Oceania",
    "region": "Queensland",
    "originalName": "Mount Coot-tha",
    "englishName": "Mount Coot-tha",
    "localizedNames": {
      "en": "Mount Coot-tha",
      "ja": "マウント・クーサ",
      "zhCN": "库萨山",
      "zhTW": "庫薩山",
      "de": "Mount Coot-tha"
    },
    "locality": "Queensland",
    "lat": -27.4733,
    "lng": 152.9511,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Mount_Coot-tha"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "structureType": "suburb",
      "operatingStatus": "active",
      "facilityDescription": "Mount Coot-tha is a mountain and suburb of the same name in Brisbane, Queensland, Australia. Visible from much of the city, the slopes of Mount Coot-tha are home to the Mount Coot-tha Forest, a popular bushwalking…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Temperate_Garden_Lagoon_%285155643237%29.jpg/500px-Temperate_Garden_Lagoon_%285155643237%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q5952779",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-nz-sky-tower",
    "countryCode": "NZ",
    "continent": "Oceania",
    "region": "Auckland Region",
    "originalName": "Sky Tower",
    "englishName": "Sky Tower",
    "localizedNames": {
      "ko": "스카이 타워",
      "en": "Sky Tower",
      "ja": "スカイタワー",
      "zhCN": "天空塔",
      "zhTW": "天空塔",
      "de": "Sky Tower"
    },
    "locality": "Auckland Region",
    "lat": -36.84847,
    "lng": 174.76231,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Sky_Tower_(Auckland)"
    ],
    "details": {
      "facilityType": "radio-mast",
      "structureHeightMeters": 328,
      "structureType": "Communications, observation, mixed use, tourism",
      "owner": "Skycity Entertainment Group",
      "yearBuilt": 1997,
      "operatingStatus": "active",
      "facilityDescription": "The Sky Tower is a telecommunications and observation tower in Auckland, New Zealand. Located at the corner of Victoria and Federal Streets within the city's CBD, it is 328 metres (1,076 ft) tall, as measured from…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Sky_Tower%2C_Auckland_-_0206_%28cropped%29.jpg/500px-Sky_Tower%2C_Auckland_-_0206_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "https://www.skycityauckland.co.nz/attractions/sky-tower/",
      "wikidataId": "Q722125",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-nz-mount-kaukau",
    "countryCode": "NZ",
    "continent": "Oceania",
    "region": "Wellington Region",
    "originalName": "Mount Kaukau",
    "englishName": "Mount Kaukau",
    "localizedNames": {
      "en": "Mount Kaukau",
      "ja": "カウカウ山"
    },
    "locality": "Wellington Region",
    "lat": -41.231469,
    "lng": 174.777989,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Mount_Kaukau"
    ],
    "details": {
      "facilityType": "radio-mast",
      "elevationMeters": 445,
      "operatingStatus": "active",
      "facilityDescription": "Mount Kaukau (Māori: [kaʉkaʉ]) is a large hill in the northern suburbs of Wellington, New Zealand near Johnsonville, Khandallah and Ngaio. The summit is 445 m (1,460 ft) above sea level and is the most visible high…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Khandallah_Village_with_Mt._Kaukau_in_the_distance_-_panoramio.jpg/500px-Khandallah_Village_with_Mt._Kaukau_in_the_distance_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q6921610",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-nz-titahi-bay-transmitter",
    "countryCode": "NZ",
    "continent": "Oceania",
    "region": "Wellington Region",
    "originalName": "Titahi Bay Transmitter",
    "englishName": "Titahi Bay Transmitter",
    "localizedNames": {
      "en": "Titahi Bay Transmitter"
    },
    "locality": "Wellington Region",
    "lat": -41.096111,
    "lng": 174.842778,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Titahi_Bay_Transmitter"
    ],
    "details": {
      "facilityType": "mediumwave-transmitter",
      "structureHeightMeters": 212,
      "operatingStatus": "active",
      "facilityDescription": "The Titahi Bay Transmitter, which until 16 February 2016 was New Zealand's second tallest structure, transmitted AM radio signals from a 220 metres tall radio mast insulated against ground at Titahi Bay in New Zealand.",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/NZmast1.JPG/500px-NZmast1.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q7809711",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-za-sentech-tower",
    "countryCode": "ZA",
    "continent": "Africa",
    "region": "Johannesburg",
    "originalName": "Sentech Tower",
    "englishName": "Sentech Tower",
    "localizedNames": {
      "en": "Sentech Tower",
      "ja": "センテックタワー",
      "de": "Sentech Tower"
    },
    "locality": "Johannesburg",
    "lat": -26.1925,
    "lng": 28.006667,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Brixton_Tower"
    ],
    "details": {
      "facilityType": "television-broadcast-tower",
      "structureHeightMeters": 237,
      "structureType": "Cantilever concrete-shafted television tower",
      "yearBuilt": 1962,
      "operatingStatus": "active",
      "facilityDescription": "The Sentech Tower, previously named the Albert Hertzog Tower and commonly known as the Brixton Tower, is a 237-metre-high (778 ft) concrete television tower in the Brixton suburb of Johannesburg, South Africa, near…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/SouthAfrica_Johannesburg-Brixton_SentechTower.jpg/500px-SouthAfrica_Johannesburg-Brixton_SentechTower.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1364681",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-za-hillbrow-tower",
    "countryCode": "ZA",
    "continent": "Africa",
    "region": "Johannesburg",
    "originalName": "Hillbrow Tower",
    "englishName": "Hillbrow Tower",
    "localizedNames": {
      "ko": "힐브로 타워",
      "en": "Hillbrow Tower",
      "ja": "ヒルブロウ・タワー",
      "de": "Telkom Joburg Tower"
    },
    "locality": "Johannesburg",
    "lat": -26.186944,
    "lng": 28.049167,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Hillbrow_Tower"
    ],
    "details": {
      "facilityType": "broadcast-tower",
      "structureHeightMeters": 269,
      "antennaHeightMeters": 269,
      "structureType": "Radio tower",
      "owner": "Telkom (South Africa)",
      "yearBuilt": 1971,
      "operatingStatus": "active",
      "facilityDescription": "The Hillbrow Tower (officially the Telkom Joburg Tower, and formerly JG Strijdom Tower) is a tall tower located in the suburb of Hillbrow in Johannesburg, South Africa. At 269 m (883 ft), it was the tallest tower in…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Hillbrow_Tower-1.jpg/500px-Hillbrow_Tower-1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "wikidataId": "Q1563940",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-eg-cairo-tower",
    "countryCode": "EG",
    "continent": "Africa",
    "region": "Zamalek",
    "originalName": "Cairo Tower",
    "englishName": "Cairo Tower",
    "localizedNames": {
      "ko": "카이로 타워",
      "en": "Cairo Tower",
      "ja": "カイロ・タワー",
      "de": "Fernsehturm Kairo"
    },
    "locality": "Zamalek",
    "lat": 30.045833,
    "lng": 31.224444,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Cairo_Tower"
    ],
    "details": {
      "facilityType": "other-broadcast-facility",
      "structureHeightMeters": 187,
      "antennaHeightMeters": 187,
      "structureType": "Communications, observation, restaurants, visitor attraction",
      "owner": "Government of Egypt",
      "yearBuilt": 1961,
      "operatingStatus": "active",
      "facilityDescription": "The Cairo Tower (Arabic: برج القاهرة, Borg El-Qāhira) is a free-standing concrete tower in Cairo, Egypt. At 187 m (614 ft), it was the tallest structure in Egypt for 37 years until 1998, when it was surpassed by the…",
      "imageUrls": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Cairo_Tower_%2814795997855%29.jpg/500px-Cairo_Tower_%2814795997855%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
      ],
      "officialWebsite": "http://www.cairotower.net/",
      "wikidataId": "Q614684",
      "sourceLanguage": "en"
    }
  },
  {
    "id": "gf-ma-nador-transmitter",
    "countryCode": "MA",
    "continent": "Africa",
    "region": "Selouane",
    "originalName": "Nador transmitter",
    "englishName": "Nador transmitter",
    "localizedNames": {
      "en": "Nador transmitter",
      "ja": "ナドール通信塔",
      "de": "Sender Nador"
    },
    "locality": "Selouane",
    "lat": 35.041389,
    "lng": -2.918611,
    "coordinateAccuracy": "exact",
    "coordinateSource": "en.wikipedia GeoCoordinates / Wikidata",
    "verificationStatus": "verified",
    "sourceUrls": [
      "https://en.wikipedia.org/wiki/Nador_transmitter"
    ],
    "details": {
      "facilityType": "shortwave-transmitter",
      "structureHeightMeters": 380,
      "structureType": "Mast radiator",
      "owner": "Medi 1 radio",
      "yearDecommissioned": 2026,
      "operatingStatus": "historical",
      "facilityDescription": "Nador transmitter is the main transmission facility for longwave and shortwave of Medi 1 Radio, a privately owned broadcasting company of Morocco. It is situated approximately 18 kilometres south of the city of Nador…",
      "imageUrls": [
        "https://upload.wikimedia.org/wikipedia/commons/d/d1/Nador-transmitter-low.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
      ],
      "wikidataId": "Q2091534",
      "sourceLanguage": "en"
    }
  }
];
