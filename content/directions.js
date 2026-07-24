window.GERMAN_LESSONS = window.GERMAN_LESSONS || [];
window.GERMAN_LESSONS.push({
  id: "directions",
  order: 7,
  emoji: "🧭",
  title: "Directions & Emergencies",
  titleDe: "Wegbeschreibung & Notfall",
  level: "A1",
  blurb: "Learn simple phrases for asking directions and getting help in an emergency.",
  sections: [
    {
      heading: "Asking the way",
      items: [
        { de: "Entschuldigung, wo ist …?", en: "Excuse me, where is …?", say: "ent-SHOOL-dee-gung, vo ist …?", note: "" },
        { de: "Wie komme ich zum Bahnhof?", en: "How do I get to the train station?", say: "vee KOM-uh ish tsoom BAHN-hohf?", note: "" },
        { de: "Wie komme ich zur Apotheke?", en: "How do I get to the pharmacy?", say: "vee KOM-uh ish tsoor ah-po-TAY-kuh?", note: "" },
        { de: "Ist es weit von hier?", en: "Is it far from here?", say: "ist es VYT fon heer?", note: "" },
        { de: "Können Sie mir das auf der Karte zeigen?", en: "Can you show me that on the map?", say: "KUR-nen zee meer dahs owf dair KAR-tuh TSY-gen?", note: "" }
      ]
    },
    {
      heading: "Understanding directions",
      items: [
        { de: "links", en: "left", say: "links", note: "" },
        { de: "rechts", en: "right", say: "reshts", note: "" },
        { de: "geradeaus", en: "straight ahead", say: "gair-ah-de-OWS", note: "" },
        { de: "an der Ecke", en: "at the corner", say: "an dair EK-uh", note: "" },
        { de: "die erste Straße links", en: "the first street on the left", say: "dee AIR-stuh SHTRAH-suh links", note: "" },
        { de: "die zweite Straße rechts", en: "the second street on the right", say: "dee TSVY-tuh SHTRAH-suh reshts", note: "" },
        { de: "gegenüber", en: "opposite / across from", say: "gay-gen-EW-ber", note: "" },
        { de: "neben", en: "next to", say: "NAY-ben", note: "" },
        { de: "bis zur Ampel", en: "until the traffic light", say: "bis tsoor AHM-pel", note: "" }
      ]
    },
    {
      heading: "Useful places",
      items: [
        { de: "der Bahnhof", en: "the train station", say: "dair BAHN-hohf", note: "" },
        { de: "die Bushaltestelle", en: "the bus stop", say: "dee BOOS-hal-tuh-shtel-uh", note: "" },
        { de: "die Toilette", en: "the toilet / restroom", say: "dee twah-LET-uh", note: "" },
        { de: "die Apotheke", en: "the pharmacy", say: "ah-po-TAY-kuh", note: "An Apotheke sells medicine. A Drogerie sells toiletries, not medicine." },
        { de: "das Krankenhaus", en: "the hospital", say: "dahs KRAHN-ken-hows", note: "" },
        { de: "der Geldautomat", en: "the ATM", say: "dair GELT-ow-toh-maht", note: "" },
        { de: "die Polizei", en: "the police", say: "dee po-lee-TSY", note: "110 is the number for the police in Germany." },
        { de: "das Rathaus", en: "the town hall", say: "dahs RAHT-hows", note: "" }
      ]
    },
    {
      heading: "Getting around",
      items: [
        { de: "Wo ist die nächste Bushaltestelle?", en: "Where is the nearest bus stop?", say: "vo ist dee NAYKH-stuh BOOS-hal-tuh-shtel-uh?", note: "" },
        { de: "Welcher Bus fährt zum Zentrum?", en: "Which bus goes to the city center?", say: "VEL-sher boos fairt tsoom TSEN-troom?", note: "" },
        { de: "Ich habe mich verlaufen.", en: "I am lost.", say: "ish HAH-buh mish fair-LOW-fen", note: "" },
        { de: "Ich suche dieses Hotel.", en: "I am looking for this hotel.", say: "ish ZOO-khuh DEE-zes ho-TEL", note: "" }
      ]
    },
    {
      heading: "Emergencies",
      items: [
        { de: "Hilfe!", en: "Help!", say: "HIL-fuh!", note: "" },
        { de: "Rufen Sie die Polizei!", en: "Call the police!", say: "ROO-fen zee dee po-lee-TSY!", note: "" },
        { de: "Rufen Sie einen Krankenwagen!", en: "Call an ambulance!", say: "ROO-fen zee EYE-nen KRAHN-ken-vah-gen!", note: "" },
        { de: "Ich brauche einen Arzt.", en: "I need a doctor.", say: "ish BROW-khuh EYE-nen ARTST", note: "" },
        { de: "Es ist ein Notfall.", en: "It is an emergency.", say: "es ist ine NOHT-fal", note: "" },
        { de: "Der Notruf ist 112.", en: "The emergency number is 112.", say: "dair NOHT-roof ist AINS-AINS-TSVAI", note: "112 is the emergency number across the EU. It is free to call." }
      ]
    },
    {
      heading: "Not feeling well",
      items: [
        { de: "Ich fühle mich nicht gut.", en: "I do not feel well.", say: "ish FEW-luh mish nisht GOOT", note: "" },
        { de: "Ich habe Kopfschmerzen.", en: "I have a headache.", say: "ish HAH-buh KOPF-shmair-tsen", note: "" },
        { de: "Ich habe Bauchschmerzen.", en: "I have a stomachache.", say: "ish HAH-buh BOWKH-shmair-tsen", note: "" },
        { de: "Haben Sie etwas gegen Kopfschmerzen?", en: "Do you have something for a headache?", say: "HAH-ben zee ET-vahs GAY-gen KOPF-shmair-tsen?", note: "" },
        { de: "Ich brauche ein Medikament.", en: "I need a medicine.", say: "ish BROW-khuh ine meh-dee-kah-MENT", note: "At night, only an emergency pharmacy, called a Notdienst, stays open." }
      ]
    }
  ],
  dialogue: {
    title: "Asking the way to the station",
    lines: [
      { who: "You", de: "Entschuldigung, wie komme ich zum Bahnhof?", en: "Excuse me, how do I get to the train station?" },
      { who: "Local", de: "Gehen Sie geradeaus und nehmen Sie dann die zweite Straße rechts.", en: "Go straight ahead and then take the second street on the right." },
      { who: "You", de: "Ist es weit von hier?", en: "Is it far from here?" },
      { who: "Local", de: "Nein, es ist nur fünf Minuten zu Fuß.", en: "No, it is only five minutes on foot." },
      { who: "You", de: "Vielen Dank für Ihre Hilfe!", en: "Thank you very much for your help!" },
      { who: "Local", de: "Gern geschehen!", en: "You are welcome!" }
    ]
  },
  tips: [
    "Germans use the formal Sie with strangers. Say Können Sie… or Haben Sie… when you ask for help.",
    "Ich habe mich verlaufen is a simple way to tell someone you are lost.",
    "112 works free across the EU for an ambulance or fire. 110 is the direct number for the police in Germany.",
    "Not sure which bus to take? Just ask: Welcher Bus fährt zum Zentrum?"
  ]
});
