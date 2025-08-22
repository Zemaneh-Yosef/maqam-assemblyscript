// The entry file of your WebAssembly module.

import { JewishCalendar, Calendar, Parsha } from "./minified_jcal";

enum makam {
  HOSENI,
  HIJAZ,
  HIJAZ_KAR,
  BAYAT,
  SABA,
  SIGAH,
  AJAM,
  RAST,
  SASGAR,
  IRAQ,
  MAHOUR,
  NAHWAND,
  NAWAH,
  MEHAYAR,
  BUSTANIGAR,
  ASHIRAN,
  GIRKA,
  OJ,
  RAHAWI,
  ARAZBAR,
  SHURI,
  KURD,
  ZANGIRAN,
  MOUHAYAR,

  // TURKISH
  HUSEYNI,
  ACEM_ASHIRAN,
  SEGAH,
  HICAZ,
  NAHOFT,
  DUGAH,
  MAHUR,
  NIHAVEND,
  ARABAN,
  BEYATI,
  USSAK,
  ISFAHAN,
  CARGAH,
  SEHNAZ,
  SEBAH,

  // GREEK
  FARAHNAQ,
  HUZAM,
  QARGIGAR,
  BUSALIQ,
  MUHAYER,
  SUZNIQ,
  BAYATI,

  // Questionable Makam
  Q_BUSTANIGAR,
  Q_FARAHNAQ,
  Q_HOSENI,
  Q_SIGAH,
  Q_QARGIGAR
}

const makamHeaders = new Map<string, string[]>()
  .set("bereshit", [
    "ADES: 24793",
    "GABRIEL A SHREM 1964 SUHV",
    "TABBUSH Ms NLI 8*7622, Aleppo",
    "R COHEN \"SHIR USHBAHA\" Jerusalem, 1905",
    "TEBELE Pre1888",
    "ELIE SHAUL COHEN FROM AINTAB, ~1880",
    "YAAQOB ABADI-PARSIYA",
    "YISHAQ YEQAR ARGENTINA",
    "Dibre Shelomo S KASSIN Pre1915",
    "Knis Betesh Geniza List, Aleppo",
    "ABRAHAM DWECK Pre1920",
    "IDELSOHN Pre1923",
    "S SAGIR Laniado",
    "M H Elias, SHIR HADASH, Jerusalem, 1930",
    "ASHEAR list",
    "ASHEAR NOTES 1936-1940",
    "ABRAHAM E SHREM ~1945",
    "Argentina 1947 & Ezra Mishanieh",
    "Shire Zimra H S ABOUD Jerusalem, 1950",
    "D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO",
    "YOSEF YEHEZKEL Jerusalem 1975",
    "Ish Massliah \"Abia Renanot\" Tunisians",
    "Shaare Zimra YANANI Buenos Aires, 01",
    "BOZO, Ades, Shir Ushbaha 2005",
    "Yishaq Yeranen Halabi",
    "MOSHE AMASH (Shami)",
    "EZRA MASLATON TARAB (Shami)",
    "ABRAHAM SHAMRICHA (Shami)",
    "Victor Afya, Istanbul List",
    "Izak Alaluf, Izmir List",
    "Hallel VeZimrah, Salonika, 1928"
  ])
  .set("shemot", [
    "ADES: 24793",
    "GABRIEL A SHREM 1964 SUHV",
    "TABBUSH Ms NLI 8*7622, Aleppo",
    "R COHEN \"SHIR USHBAHA\" Jerusalem, 1905",
    "TEBELE Pre1888",
    "ELIE SHAUL COHEN FROM AINTAB, ~1880",
    "YAAQOB ABADI-PARSIYA",
    "YISHAQ YEQAR ARGENTINA",
    "Dibre Shelomo S KASSIN Pre1915",
    "Knis Betesh Geniza List, Aleppo",
    "ABRAHAM DWECK Pre1920",
    "IDELSOHN Pre1923",
    "S SAGIR Laniado",
    "M H Elias, SHIR HADASH, Jerusalem, 1930",
    "ASHEAR list",
    "ASHEAR NOTES 1936-1940",
    "ABRAHAM E SHREM ~1945",
    "Argentina 1947 & Ezra Mishanieh",
    "Shire Zimra H S ABOUD Jerusalem, 1950",
    "D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO",
    "YOSEF YEHEZKEL Jerusalem 1975",
    "Ish Massliah \"Abia Renanot\" Tunisians",
    "Shaare Zimra YANANI Buenos Aires, 01",
    "BOZO, Ades, Shir Ushbaha 2005",
    "Yishaq Yeranen Halabi",
    "MOSHE AMASH (Shami)",
    "EZRA MASLATON TARAB (Shami)",
    "ABRAHAM SHAMRICHA (Shami)",
    "Victor Afya, Istanbul List",
    "Izak Alaluf, Izmir List",
    "Hallel VeZimrah, Greece List, 1926"
  ])
  .set("vayikra", [
    "ADES: 24793",
    "GABRIEL A SHREM 1964 SUHV",
    "TABBUSH Ms NLI 8*7622, Aleppo",
    "R COHEN \"SHIR USHBAHA\" Jerusalem, 1905",
    "TEBELE Pre1888",
    "ELIE SHAUL COHEN FROM AINTAB, ~1880",
    "YAAQOB ABADI-PARSIYA",
    "YISHAQ YEQAR ARGENTINA",
    "Dibre Shelomo S KASSIN Pre1915",
    "Knis Betesh Geniza List, Aleppo",
    "ABRAHAM DWECK Pre1920",
    "IDELSOHN Pre1923",
    "S SAGIR Laniado",
    "M H Elias, SHIR HADASH, Jerusalem, 1930",
    "ASHEAR list",
    "ASHEAR NOTES 1936-1940",
    "ABRAHAM E SHREM ~1945",
    "Argentina 1947 & Ezra Mishanieh",
    "Shire Zimra H S ABOUD Jerusalem, 1950",
    "D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO",
    "YOSEF YEHEZKEL Jerusalem 1975",
    "Ish Massliah \"Abia Renanot\" Tunisians",
    "Shaare Zimra YANANI Buenos Aires, 01",
    "BOZO, Ades, Shir Ushbaha 2005",
    "Yishaq Yeranen Halabi",
    "MOSHE AMASH (Shami)",
    "EZRA MASLATON TARAB (Shami)",
    "ABRAHAM SHAMRICHA (Shami)",
    "Victor Afya, Istanbul List",
    "Izak Alaluf, Izmir List",
    "Hallel VeZimrah, Greece List, 1926"
  ])
  .set("bamidbar", [
    "ADES: 24793",
    "GABRIEL A SHREM 1964 SUHV",
    "TABBUSH Ms NLI 8*7622, Aleppo",
    "R COHEN \"SHIR USHBAHA\" Jerusalem, 1905",
    "TEBELE Pre1888",
    "ELIE SHAUL COHEN FROM AINTAB, ~1880",
    "YAAQOB ABADI-PARSIYA",
    "YISHAQ YEQAR ARGENTINA",
    "Dibre Shelomo S KASSIN Pre1915",
    "Knis Betesh Geniza List, Aleppo",
    "ABRAHAM DWECK Pre1920",
    "IDELSOHN Pre1923",
    "S SAGIR Laniado",
    "M H Elias, SHIR HADASH, Jerusalem, 1930",
    "ASHEAR list",
    "ASHEAR NOTES 1936-1940",
    "ABRAHAM E SHREM ~1945",
    "Argentina 1947 & Ezra Mishanieh",
    "Shire Zimra H S ABOUD Jerusalem, 1950",
    "D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO",
    "YOSEF YEHEZKEL Jerusalem 1975",
    "Ish Massliah \"Abia Renanot\" Tunisians",
    "Shaare Zimra YANANI Buenos Aires, 01",
    "BOZO, Ades, Shir Ushbaha 2005",
    "Yishaq Yeranen Halabi",
    "MOSHE AMASH (Shami)",
    "EZRA MASLATON TARAB (Shami)",
    "ABRAHAM SHAMRICHA (Shami)",
    "Hallel VeZimrah, Greece List, 1926"
  ])
  .set("devarim", [
    "ADES: 24793",
    "GABRIEL A SHREM 1964 SUHV",
    "TABBUSH Ms NLI 8*7622, Aleppo",
    "R COHEN \"SHIR USHBAHA\" Jerusalem, 1905",
    "TEBELE Pre1888",
    "ELIE SHAUL COHEN FROM AINTAB, ~1880",
    "YAAQOB ABADI-PARSIYA",
    "YISHAQ YEQAR ARGENTINA",
    "Dibre Shelomo S KASSIN Pre1915",
    "Knis Betesh Geniza List, Aleppo",
    "ABRAHAM DWECK Pre1920",
    "IDELSOHN Pre1923",
    "S SAGIR Laniado",
    "M H Elias, SHIR HADASH, Jerusalem, 1930",
    "ASHEAR list",
    "ASHEAR NOTES 1936-1940",
    "ABRAHAM E SHREM ~1945",
    "Argentina 1947 & Ezra Mishanieh",
    "Shire Zimra H S ABOUD Jerusalem, 1950",
    "D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO",
    "YOSEF YEHEZKEL Jerusalem 1975",
    "Ish Massliah \"Abia Renanot\" Tunisians",
    "Shaare Zimra YANANI Buenos Aires, 01",
    "BOZO, Ades, Shir Ushbaha 2005",
    "Yishaq Yeranen Halabi",
    "MOSHE AMASH (Shami)",
    "EZRA MASLATON TARAB (Shami)",
    "ABRAHAM SHAMRICHA (Shami)",
    "Hallel VeZimrah, Greece List, 1926"
  ])

export function indexForToday(yomTovIndex: i32, dayOfMonth: i32, dayOfWeek: i32, dayOfHanukah: i32, parasha: i32, israel: boolean): string {
  const data = getData(yomTovIndex, dayOfMonth, dayOfWeek, dayOfHanukah, parasha, israel);

  const keys = data.keys()
  const values = data.values()

  let string = '{';
  for (let index = 0; index < keys.length; index++) {
    const key = keys[index];
    const makamList = values[index];
    string += '"' + key.replaceAll('"', '\\"') + '": [';
    for (let makamIndex = 0; makamIndex < makamList.length; makamIndex++) {
      const m = makamList[makamIndex];
      string += m.toString();
      if (makamIndex < makamList.length - 1) {
        string += ', ';
      }
    }
    string += ']';
    if (index < keys.length - 1) {
      string += ', ';
    }
  }
  string += '}';
  return string;
}
function getData(yomTovIndex: i32, dayOfMonth: i32, dayOfWeek: i32, dayOfHanukah: i32, parasha: i32, israel: boolean): Map<string, makam[]> {
  switch (yomTovIndex) {
    case JewishCalendar.ROSH_HASHANA:
      if (dayOfMonth == 1)
        return new Map<string, makam[]>()
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.HOSENI])
          .set("YISHAQ YEQAR ARGENTINA", [makam.HIJAZ])
          .set("IDELSOHN Pre1923", [makam.SABA]);
      else
        return new Map<string, makam[]>()
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.HOSENI])
          .set("YISHAQ YEQAR ARGENTINA", [makam.HIJAZ])
          .set("IDELSOHN Pre1923", [makam.BAYAT])
      break;
    case JewishCalendar.YOM_KIPPUR:
      return new Map<string, makam[]>()
        .set("Eliahou Yaaqob DWECK-KESAR", [makam.HIJAZ, makam.HOSENI])
        .set("YISHAQ YEQAR ARGENTINA", [makam.HIJAZ])
        .set("IDELSOHN Pre1923", [makam.HIJAZ])
      break;
    case JewishCalendar.SUCCOS:
      if (dayOfMonth == 15)
        return new Map<string, makam[]>()
          .set("SASSOON #647 Aleppo, 1850", [makam.SIGAH])
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.SIGAH])
          .set("YAAQOB ABADI-PARSIYA", [makam.SIGAH])
          .set("YISHAQ YEQAR ARGENTINA", [makam.SIGAH])
          .set("ABRAHAM DWECK Pre1920", [makam.SIGAH])
          .set("IDELSOHN Pre1923", [makam.SIGAH])
          .set("S SAGIR Laniado", [makam.SIGAH])
          .set("ASHEAR list", [makam.SIGAH])
          .set("ASHEAR NOTES 1936-1940", [makam.SIGAH])
          .set("ABRAHAM E SHREM ~1945", [makam.SIGAH])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.SIGAH])
          .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.SIGAH])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.SIGAH])
          .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.AJAM])
          .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.SIGAH])
          .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.SIGAH])
          .set("BOZO, Ades, Shir Ushbaha 2005", [makam.SIGAH])
          .set("MOSHE AMASH (Shami)", [makam.RAST])
          .set("EZRA MASLATON TARAB (Shami)", [makam.RAST])
          .set("ABRAHAM SHAMRICHA (Shami)", [makam.RAST])
          .set("Hallel VeZimrah, Greece List, 1926", [makam.SIGAH])
      else
        return new Map<string, makam[]>()
          .set("SASSOON #647 Aleppo, 1850", [makam.SASGAR])
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.AJAM])
          .set("YAAQOB ABADI-PARSIYA", [makam.SASGAR])
          .set("YISHAQ YEQAR ARGENTINA", [makam.AJAM])
          .set("ABRAHAM DWECK Pre1920", [makam.SASGAR])
          .set("S SAGIR Laniado", [makam.AJAM])
          .set("ASHEAR list", [makam.AJAM])
          .set("ASHEAR NOTES 1936-1940", [makam.AJAM])
          .set("ABRAHAM E SHREM ~1945", [makam.AJAM])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.AJAM])
          .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.AJAM])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.AJAM])
          .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.AJAM])
          .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.AJAM])
          .set("BOZO, Ades, Shir Ushbaha 2005", [makam.AJAM])
          .set("MOSHE AMASH (Shami)", [makam.SIGAH])
          .set("EZRA MASLATON TARAB (Shami)", [makam.SIGAH])
          .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
          .set("Hallel VeZimrah, Greece List, 1926", [makam.RAST])
      break;
    case JewishCalendar.CHOL_HAMOED_SUCCOS:
      const sukkotHHreturnData = new Map<number, Map<string, makam[]>>()
        .set(16, new Map<string, makam[]>()
          .set("SASSOON #647 Aleppo, 1850", [makam.SASGAR])
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.AJAM])
          .set("YAAQOB ABADI-PARSIYA", [makam.SASGAR])
          .set("YISHAQ YEQAR ARGENTINA", [makam.AJAM])
          .set("ABRAHAM DWECK Pre1920", [makam.SASGAR])
          .set("S SAGIR Laniado", [makam.AJAM])
          .set("ASHEAR list", [makam.AJAM])
          .set("ASHEAR NOTES 1936-1940", [makam.AJAM])
          .set("ABRAHAM E SHREM ~1945", [makam.AJAM])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.AJAM])
          .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.AJAM])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.AJAM])
          .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.AJAM])
          .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.AJAM])
          .set("BOZO, Ades, Shir Ushbaha 2005", [makam.AJAM])
          .set("MOSHE AMASH (Shami)", [makam.SIGAH])
          .set("EZRA MASLATON TARAB (Shami)", [makam.SIGAH])
          .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
          .set("Hallel VeZimrah, Greece List, 1926", [makam.RAST])
        ) // Day 2 of Diaspora, but 1st day Hol Hamoed Israel
        .set(17, new Map<string, makam[]>()
          .set("SASSOON #647 Aleppo, 1850", [makam.IRAQ])
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.SABA])
          .set("YAAQOB ABADI-PARSIYA", [makam.IRAQ])
          .set("YISHAQ YEQAR ARGENTINA", [makam.SABA])
          .set("ASHEAR list", [makam.IRAQ])
          .set("ASHEAR NOTES 1936-1940", [makam.IRAQ])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.IRAQ])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.IRAQ])
        )
        .set(18, new Map<string, makam[]>()
          .set("SASSOON #647 Aleppo, 1850", [makam.SABA])
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.BAYAT])
          .set("YAAQOB ABADI-PARSIYA", [makam.SABA])
          .set("YISHAQ YEQAR ARGENTINA", [makam.RAST])
          .set("ASHEAR list", [makam.RAST])
          .set("ASHEAR NOTES 1936-1940", [makam.RAST])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.RAST])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.RAST])
        )
        .set(19, new Map<string, makam[]>()
          .set("SASSOON #647 Aleppo, 1850", [makam.RAST])
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.RAST])
          .set("YAAQOB ABADI-PARSIYA", [makam.RAST])
          .set("YISHAQ YEQAR ARGENTINA", [makam.BAYAT])
          .set("ASHEAR list", [makam.NAWAH])
          .set("ASHEAR NOTES 1936-1940", [makam.NAWAH])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.NAHWAND])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.NAHWAND])
        )
        .set(20, new Map<string, makam[]>()
          .set("SASSOON #647 Aleppo, 1850", [makam.HOSENI])
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.NAWAH])
          .set("YAAQOB ABADI-PARSIYA", [makam.HOSENI])
          .set("YISHAQ YEQAR ARGENTINA", [makam.HOSENI])
          .set("ASHEAR list", [makam.BAYAT])
          .set("ASHEAR NOTES 1936-1940", [makam.BAYAT])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.BAYAT])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.HOSENI]))
        .get(dayOfMonth);

      if (dayOfWeek == Calendar.SATURDAY)
        sukkotHHreturnData
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.ASHIRAN])
          .set("ASHEAR NOTES 1936-1940", [makam.MAHOUR])
          .set("ABRAHAM E SHREM ~1945", [makam.BAYAT])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.BAYAT])
          .set("BOZO, Ades, Shir Ushbaha 2005", [makam.BAYAT])
          .set("MOSHE AMASH (Shami)", [makam.SABA])
          .set("EZRA MASLATON TARAB (Shami)", [makam.BAYAT])
          .set("Hallel VeZimrah, Greece List, 1926", [makam.Q_BUSTANIGAR])
          ;

      return sukkotHHreturnData;
      break;
    case JewishCalendar.HOSHANA_RABBA:
      return new Map<string, makam[]>()
        .set("Eliahou Yaaqob DWECK-KESAR", [makam.HOSENI])
        .set("YAAQOB ABADI-PARSIYA", [makam.SABA])
        .set("YISHAQ YEQAR ARGENTINA", [makam.ASHIRAN])
        .set("ASHEAR list", [makam.MEHAYAR])
        .set("ASHEAR NOTES 1936-1940", [makam.MEHAYAR])
        .set("Argentina 1947 & Ezra Mishanieh", [makam.MEHAYAR])
    case JewishCalendar.SHEMINI_ATZERES:
      if (!israel) {
        return new Map<string, makam[]>()
          .set("SASSOON #647 Aleppo, 1850", [makam.AJAM])
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.ASHIRAN])
          .set("YAAQOB ABADI-PARSIYA", [makam.BAYAT])
          .set("ABRAHAM DWECK Pre1920", [makam.BAYAT])
          .set("ASHEAR list", [makam.AJAM])
          .set("ASHEAR NOTES 1936-1940", [makam.AJAM])
          .set("ABRAHAM E SHREM ~1945", [makam.SABA])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.AJAM])
          .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.HOSENI])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.SABA, makam.SIGAH])
          .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.RAST])
          .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.AJAM])
          .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.SABA])
          .set("BOZO, Ades, Shir Ushbaha 2005", [makam.SABA, makam.SIGAH, makam.HOSENI])
          .set("MOSHE AMASH (Shami)", [makam.RAST])
          .set("EZRA MASLATON TARAB (Shami)", [makam.RAST])
          .set("ABRAHAM SHAMRICHA (Shami)", [makam.RAST])
          .set("Hallel VeZimrah, Greece List, 1926", [makam.HIJAZ_KAR])
      } else {
        // This data is taken from the Parasha Page on VeZot Haberacha
        return new Map<string, makam[]>()
          .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.AJAM])
          .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.AJAM])
          .set("TEBELE Pre1888", [makam.AJAM])
          .set("YAAQOB ABADI-PARSIYA", [makam.AJAM])
          .set("YISHAQ YEQAR ARGENTINA", [makam.AJAM])
          .set("ADES: 24793", [makam.AJAM])
          .set("Dibre Shelomo S KASSIN Pre1915", [makam.AJAM])
          .set("ABRAHAM DWECK Pre1920", [makam.AJAM])
          .set("IDELSOHN Pre1923", [makam.AJAM])
          .set("S SAGIR Laniado", [makam.AJAM])
          .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.AJAM])
          .set("ASHEAR list", [makam.AJAM])
          .set("ABRAHAM E SHREM ~1945", [makam.AJAM])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.AJAM])
          .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.AJAM])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.AJAM])
          .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.AJAM])
          .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.AJAM])
          .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.AJAM])
          .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.AJAM])
          .set("BOZO, Ades, Shir Ushbaha 2005", [makam.AJAM])
          .set("Yishaq Yeranen Halabi", [makam.AJAM])
          .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
      }
      break;
    case JewishCalendar.SIMCHAS_TORAH:
      // This data is taken from the Yom Tov Page
      return new Map<string, makam[]>()
        .set("SASSOON #647 Aleppo, 1850", [makam.BAYAT])
        .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.AJAM])
        .set("Eliahou Yaaqob DWECK-KESAR", [makam.AJAM])
        .set("YAAQOB ABADI-PARSIYA", [makam.AJAM])
        .set("YISHAQ YEQAR ARGENTINA", [makam.AJAM])
        .set("ADES: 24793", [makam.AJAM])
        .set("Dibre Shelomo S KASSIN Pre1915", [makam.AJAM])
        .set("ABRAHAM DWECK Pre1920", [makam.AJAM])
        .set("IDELSOHN Pre1923", [makam.AJAM])
        .set("S SAGIR Laniado", [makam.AJAM])
        .set("ASHEAR list", [makam.SABA])
        .set("ASHEAR NOTES 1936-1940", [makam.SABA])
        .set("ABRAHAM E SHREM ~1945", [makam.AJAM])
        .set("Argentina 1947 & Ezra Mishanieh", [makam.SABA])
        .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.AJAM])
        .set("GABRIEL A SHREM 1964 SUHV", [makam.AJAM])
        .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.GIRKA])
        .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.SIGAH])
        .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.AJAM])
        .set("BOZO, Ades, Shir Ushbaha 2005", [makam.AJAM])
        .set("Yishaq Yeranen Halabi", [makam.AJAM])
        .set("MOSHE AMASH (Shami)", [makam.BAYAT])
        .set("EZRA MASLATON TARAB (Shami)", [makam.BAYAT])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
    case JewishCalendar.PURIM:
    case JewishCalendar.SHUSHAN_PURIM:
      return new Map<string, makam[]>()
        .set("Eliahou Yaaqob DWECK-KESAR", [makam.OJ, makam.SABA])
        .set("IDELSOHN Pre1923", [makam.OJ, makam.SIGAH])
        .set("ASHEAR NOTES 1936-1940", [makam.SIGAH])
        .set("GABRIEL A SHREM 1964 SUHV",
          [(yomTovIndex == JewishCalendar.PURIM ? makam.OJ : makam.SIGAH)])
        .set("BOZO, Ades, Shir Ushbaha 2005", [makam.OJ, makam.SIGAH])
        .set("MOSHE AMASH (Shami)", [makam.SIGAH])
        .set("EZRA MASLATON TARAB (Shami)",
          [(yomTovIndex == JewishCalendar.PURIM ? makam.SIGAH : makam.RAST)])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.SIGAH])
    case JewishCalendar.PESACH:
      return new Map<number, Map<string, makam[]>>()
        .set(15, new Map<string, makam[]>()
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.SIGAH])
          .set("YAAQOB ABADI-PARSIYA", [makam.SIGAH])
          .set("ABRAHAM DWECK Pre1920", [makam.SIGAH])
          .set("IDELSOHN Pre1923", [makam.BAYAT])
          .set("S SAGIR Laniado", [makam.SIGAH])
          .set("ASHEAR list", [makam.SIGAH])
          .set("ASHEAR NOTES 1936-1940", [makam.SIGAH])
          .set("ABRAHAM E SHREM ~1945", [makam.SIGAH])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.SIGAH])
          .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.SIGAH])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.SIGAH])
          .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.SIGAH])
          .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.SIGAH])
          .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.SIGAH])
          .set("BOZO, Ades, Shir Ushbaha 2005", [makam.SIGAH, makam.BAYAT])
          .set("MOSHE AMASH (Shami)", [makam.RAST])
          .set("EZRA MASLATON TARAB (Shami)", [makam.RAST])
          .set("ABRAHAM SHAMRICHA (Shami)", [makam.RAST])
          .set("Hallel VeZimrah, Greece List, 1926", [makam.SIGAH])
        )
        .set(16, new Map<string, makam[]>()
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.AJAM])
          .set("YAAQOB ABADI-PARSIYA", [makam.SASGAR])
          .set("ABRAHAM DWECK Pre1920", [makam.SASGAR])
          .set("IDELSOHN Pre1923", [makam.SASGAR])
          .set("S SAGIR Laniado", [makam.AJAM])
          .set("ASHEAR list", [makam.AJAM])
          .set("ASHEAR NOTES 1936-1940", [makam.AJAM])
          .set("ABRAHAM E SHREM ~1945", [makam.AJAM])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.AJAM])
          .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.AJAM])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.AJAM])
          .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.AJAM])
          .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.AJAM])
          .set("BOZO, Ades, Shir Ushbaha 2005", [makam.AJAM, makam.SASGAR])
          .set("MOSHE AMASH (Shami)", [makam.SIGAH])
          .set("EZRA MASLATON TARAB (Shami)", [makam.SIGAH])
          .set("ABRAHAM SHAMRICHA (Shami)", [makam.SIGAH])
          .set("Hallel VeZimrah, Greece List, 1926", [makam.AJAM])
        )
        .set(21, new Map<string, makam[]>()
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.AJAM])
          .set("YAAQOB ABADI-PARSIYA", [makam.AJAM])
          .set("ABRAHAM DWECK Pre1920", [makam.AJAM])
          .set("IDELSOHN Pre1923", [makam.AJAM])
          .set("S SAGIR Laniado", [makam.AJAM])
          .set("ASHEAR list", [makam.AJAM])
          .set("ASHEAR NOTES 1936-1940", [makam.AJAM])
          .set("ABRAHAM E SHREM ~1945", [makam.AJAM])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.AJAM])
          .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.AJAM])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.AJAM])
          .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.GIRKA])
          .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.AJAM])
          .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.AJAM])
          .set("BOZO, Ades, Shir Ushbaha 2005", [makam.AJAM])
          .set("MOSHE AMASH (Shami)", [makam.AJAM])
          .set("EZRA MASLATON TARAB (Shami)", [makam.AJAM])
          .set("ABRAHAM SHAMRICHA (Shami)", [makam.AJAM])
          .set("Hallel VeZimrah, Greece List, 1926", [makam.FARAHNAQ])
        )
        .set(22, new Map<string, makam[]>()
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.ASHIRAN])
          .set("ABRAHAM DWECK Pre1920", [makam.BAYAT])
          .set("IDELSOHN Pre1923", [makam.MEHAYAR])
          .set("S SAGIR Laniado", [makam.SABA])
          .set("ASHEAR list", [makam.SABA])
          .set("ASHEAR NOTES 1936-1940", [makam.SABA])
          .set("ABRAHAM E SHREM ~1945", [makam.SABA])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.SABA])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.SABA])
          .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.SABA])
          .set("BOZO, Ades, Shir Ushbaha 2005", [makam.SABA, makam.MEHAYAR])
          .set("MOSHE AMASH (Shami)", [makam.BAYAT])
          .set("EZRA MASLATON TARAB (Shami)", [makam.BAYAT])
          .set("Hallel VeZimrah, Greece List, 1926", [makam.IRAQ])
        ).get(dayOfMonth);
      break;
    case JewishCalendar.CHOL_HAMOED_PESACH:
      const pesachHHReturnData = new Map<number, Map<string, makam[]>>()
        .set(16, new Map<string, makam[]>()
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.AJAM])
          .set("YAAQOB ABADI-PARSIYA", [makam.SASGAR])
          .set("ABRAHAM DWECK Pre1920", [makam.SASGAR])
          .set("IDELSOHN Pre1923", [makam.SASGAR])
          .set("S SAGIR Laniado", [makam.AJAM])
          .set("ASHEAR list", [makam.AJAM])
          .set("ASHEAR NOTES 1936-1940", [makam.AJAM])
          .set("ABRAHAM E SHREM ~1945", [makam.AJAM])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.AJAM])
          .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.AJAM])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.AJAM])
          .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.AJAM])
          .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.AJAM])
          .set("BOZO, Ades, Shir Ushbaha 2005", [makam.AJAM, makam.SASGAR])
          .set("MOSHE AMASH (Shami)", [makam.SIGAH])
          .set("EZRA MASLATON TARAB (Shami)", [makam.SIGAH])
          .set("ABRAHAM SHAMRICHA (Shami)", [makam.SIGAH])
          .set("Hallel VeZimrah, Greece List, 1926", [makam.AJAM])
        )
        .set(17, new Map<string, makam[]>()
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.SABA])
          .set("YAAQOB ABADI-PARSIYA", [makam.IRAQ])
          .set("IDELSOHN Pre1923", [makam.IRAQ])
          .set("ASHEAR list", [makam.IRAQ])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.IRAQ])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.IRAQ])
        )
        .set(18, new Map<string, makam[]>()
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.BAYAT])
          .set("YAAQOB ABADI-PARSIYA", [makam.RAHAWI])
          .set("IDELSOHN Pre1923", [makam.RAHAWI])
          .set("ASHEAR list", [makam.SABA])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.SABA])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.RAHAWI])
        )
        .set(19, new Map<string, makam[]>()
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.RAST])
          .set("YAAQOB ABADI-PARSIYA", [makam.RAST])
          .set("IDELSOHN Pre1923", [makam.RAST])
          .set("ASHEAR list", [makam.RAST])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.RAST])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.RAST])
        )
        .set(20, new Map<string, makam[]>()
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.RAHAWI])
          .set("YAAQOB ABADI-PARSIYA", [makam.SABA])
          .set("IDELSOHN Pre1923", [makam.SABA])
          .set("ASHEAR list", [makam.BAYAT])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.BAYAT])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.BAYAT])
        )
        .get(dayOfMonth);

      if (dayOfWeek == Calendar.SATURDAY)
        pesachHHReturnData.set("GABRIEL A SHREM 1964 SUHV", [makam.BAYAT]);

      return pesachHHReturnData;
      break;
    case JewishCalendar.SHAVUOS:
      if (dayOfMonth == 7)
        return new Map<string, makam[]>()
          .set("Eliahou Yaaqob DWECK-KESAR", [makam.AJAM])
          .set("ABRAHAM DWECK Pre1920", [makam.SASGAR])
          .set("S SAGIR Laniado", [makam.AJAM])
          .set("ASHEAR list", [makam.AJAM])
          .set("ASHEAR NOTES 1936-1940", [makam.AJAM])
          .set("Argentina 1947 & Ezra Mishanieh", [makam.SASGAR])
          .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.HOSENI])
          .set("GABRIEL A SHREM 1964 SUHV", [makam.AJAM])
          .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.HOSENI])
          .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.SIGAH])
          .set("BOZO, Ades, Shir Ushbaha 2005", [makam.AJAM])
          .set("MOSHE AMASH (Shami)", [makam.BAYAT])
          .set("EZRA MASLATON TARAB (Shami)", [makam.BAYAT])
          .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
          .set("Hallel VeZimrah, Greece List, 1926", [makam.BUSTANIGAR])
          ;

      return new Map<string, makam[]>()
        .set("Eliahou Yaaqob DWECK-KESAR", [makam.SIGAH])
        .set("ABRAHAM DWECK Pre1920", [makam.SIGAH])
        .set("IDELSOHN Pre1923", [makam.SIGAH])
        .set("S SAGIR Laniado", [makam.SIGAH])
        .set("ASHEAR list", [makam.SIGAH])
        .set("ASHEAR NOTES 1936-1940", [makam.SIGAH])
        .set("Argentina 1947 & Ezra Mishanieh", [makam.SIGAH])
        .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.AJAM])
        .set("GABRIEL A SHREM 1964 SUHV", [makam.SIGAH])
        .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.BAYAT, makam.AJAM])
        .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.AJAM])
        .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.AJAM])
        .set("BOZO, Ades, Shir Ushbaha 2005", [makam.SIGAH])
        .set("MOSHE AMASH (Shami)", [makam.RAST])
        .set("EZRA MASLATON TARAB (Shami)", [makam.RAST])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.RAST])
        .set("Hallel VeZimrah, Greece List, 1926", [makam.RAST])
        ;
  }


  const parshaMap: Map<Parsha, Map<string, makam[]>> = new Map<Parsha, Map<string, makam[]>>()
    .set(Parsha.BERESHIS, fillMakamTable(makamHeaders.get("bereshit"),
      [makam.RAST],
      new Map<string, makam[]>()
        .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.RAST, makam.BAYAT])
        .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.RAST, makam.BAYAT])
        .set("Dibre Shelomo S KASSIN Pre1915", [makam.RAST, makam.BAYAT])
        .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.BAYAT, makam.RAST])
        .set("Victor Afya, Istanbul List", [makam.SEGAH])
        .set("Izak Alaluf, Izmir List", [makam.SEGAH])
    ))
    .set(Parsha.NOACH, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.IRAQ])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.IRAQ, makam.SABA])
      .set("TEBELE Pre1888", [makam.IRAQ])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.IRAQ, makam.SABA])
      .set("YAAQOB ABADI-PARSIYA", [makam.BAYAT])
      .set("YISHAQ YEQAR ARGENTINA", [makam.IRAQ])
      .set("ADES: 24793", [makam.IRAQ, makam.SABA])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.IRAQ, makam.SABA])
      .set("Knis Betesh Geniza List, Aleppo", [makam.IRAQ, makam.SIGAH])
      .set("ABRAHAM DWECK Pre1920", [makam.SIGAH])
      .set("IDELSOHN Pre1923", [makam.IRAQ])
      .set("S SAGIR Laniado", [makam.BAYAT])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.SIGAH])
      .set("ASHEAR list", [makam.IRAQ])
      .set("ASHEAR NOTES 1936-1940", [makam.IRAQ, makam.SIGAH])
      .set("ABRAHAM E SHREM ~1945", [makam.SIGAH])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.IRAQ])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.IRAQ, makam.BAYAT])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.SIGAH])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.SIGAH])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.HIJAZ])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.HIJAZ])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.BAYAT])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.BAYAT, makam.SIGAH])
      .set("Yishaq Yeranen Halabi", [makam.BAYAT])
      .set("MOSHE AMASH (Shami)", [makam.NAWAH])
      .set("EZRA MASLATON TARAB (Shami)", [makam.NAWAH])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.NAWAH])
      .set("Victor Afya, Istanbul List", [makam.HICAZ])
      .set("Izak Alaluf, Izmir List", [makam.HICAZ])
      //"Hallel VeZimrah, Salonika, 1928": "Nibah"
    )
    .set(Parsha.LECH_LECHA, fillMakamTable(makamHeaders.get("bereshit"),
      [makam.SABA],
      new Map<string, makam[]>()
        .set("MOSHE AMASH (Shami)", [makam.SIGAH, makam.IRAQ])
        .set("EZRA MASLATON TARAB (Shami)", [makam.SIGAH, makam.IRAQ])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.SIGAH])
        .set("Victor Afya, Istanbul List", [makam.HUSEYNI])
        .set("Izak Alaluf, Izmir List", [makam.HUSEYNI])
        .set("Hallel VeZimrah, Salonika, 1928", [makam.NAHOFT])
    ))
    .set(Parsha.VAERA, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.NAWAH])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.NAWAH])
      .set("TEBELE Pre1888", [makam.NAWAH])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.NAWAH])
      .set("YAAQOB ABADI-PARSIYA", [makam.NAWAH])
      .set("YISHAQ YEQAR ARGENTINA", [makam.NAWAH])
      .set("ADES: 24793", [makam.NAWAH])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.NAWAH])
      .set("Knis Betesh Geniza List, Aleppo", [makam.NAWAH])
      .set("ABRAHAM DWECK Pre1920", [makam.HOSENI])
      .set("IDELSOHN Pre1923", [makam.NAWAH])
      .set("S SAGIR Laniado", [makam.NAWAH])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.BAYAT])
      .set("ASHEAR list", [makam.NAWAH])
      .set("ASHEAR NOTES 1936-1940", [makam.NAWAH, makam.RAST])
      .set("ABRAHAM E SHREM ~1945", [makam.BAYAT])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.NAHWAND])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.NAWAH])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.RAHAWI, makam.NAWAH]) // Original Pizmonim.com entry: Just Nawah
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.BAYAT])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.HIJAZ])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.NAHWAND])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.NAWAH])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.NAWAH])
      .set("Yishaq Yeranen Halabi", [makam.NAWAH])
      .set("MOSHE AMASH (Shami)", [makam.AJAM])
      .set("EZRA MASLATON TARAB (Shami)", [makam.BAYAT])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
      .set("Victor Afya, Istanbul List", [makam.ARABAN])
      .set("Izak Alaluf, Izmir List", [makam.NIHAVEND])
      .set("Hallel VeZimrah, Salonika, 1928", [makam.HIJAZ])
    )
    .set(Parsha.CHAYEI_SARA, fillMakamTable(makamHeaders.get("bereshit"),
      [makam.HIJAZ],
      new Map<string, makam[]>()
        .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.HOSENI])
        .set("ADES: 24793", [makam.ARAZBAR])
        .set("Dibre Shelomo S KASSIN Pre1915", [makam.HIJAZ, makam.ARAZBAR])
        .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.NAHWAND])
        .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.HIJAZ_KAR])
        .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.HIJAZ_KAR])
        .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.NAHWAND])
        .set("MOSHE AMASH (Shami)", [makam.SABA])
        .set("EZRA MASLATON TARAB (Shami)", [makam.SABA])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.SABA])
        .set("Victor Afya, Istanbul List", [makam.DUGAH])
        .set("Izak Alaluf, Izmir List", [makam.DUGAH])
        .set("Hallel VeZimrah, Salonika, 1928", [makam.BUSTANIGAR])
    ))
    .set(
      Parsha.TOLDOS,
      fillMakamTable(
        makamHeaders.get("bereshit"),
        [makam.MAHOUR],
        new Map<string, makam[]>()
          .set("Knis Betesh Geniza List, Aleppo", [makam.RAST])
          .set("ABRAHAM DWECK Pre1920", [makam.RAST])
          .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.RAST])
          .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.RAST])
          .set("MOSHE AMASH (Shami)", [makam.RAST])
          .set("Victor Afya, Istanbul List", [makam.MAHUR])
          .set("Izak Alaluf, Izmir List", [makam.ARABAN])
          .set("Hallel VeZimrah, Salonika, 1928", [makam.IRAQ])
      )
    )
    .set(
      Parsha.VAYETZEI,
      new Map<string, makam[]>()
        // "TABBUSH Ms NLI 8*7622, Aleppo": ["Sharga"],
        .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.GIRKA])
        .set("TEBELE Pre1888", [makam.GIRKA])
        .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.GIRKA])
        .set("YAAQOB ABADI-PARSIYA", [makam.GIRKA])
        .set("YISHAQ YEQAR ARGENTINA", [makam.GIRKA])
        .set("ADES: 24793", [makam.GIRKA])
        .set("Dibre Shelomo S KASSIN Pre1915", [makam.GIRKA, makam.AJAM])
        .set("Knis Betesh Geniza List, Aleppo", [makam.SABA])
        .set("ABRAHAM DWECK Pre1920", [makam.SABA])
        .set("IDELSOHN Pre1923", [makam.GIRKA])
        .set("S SAGIR Laniado", [makam.AJAM])
        .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.SABA])
        // "ASHEAR list": ["Sharga"],
        .set("ASHEAR NOTES 1936-1940", [makam.AJAM])
        .set("ABRAHAM E SHREM ~1945", [makam.SABA])
        .set("Argentina 1947 & Ezra Mishanieh", [makam.GIRKA /*, "Sharga" */])
        .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.AJAM])
        .set("GABRIEL A SHREM 1964 SUHV", [makam.AJAM])
        .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.SABA])
        .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.AJAM])
        .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.AJAM])
        .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.AJAM])
        .set("BOZO, Ades, Shir Ushbaha 2005", [makam.AJAM])
        .set("Yishaq Yeranen Halabi", [makam.AJAM])
        .set("MOSHE AMASH (Shami)", [makam.AJAM])
        .set("EZRA MASLATON TARAB (Shami)", [makam.AJAM])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.AJAM])
        .set("Victor Afya, Istanbul List", [makam.NIHAVEND])
        .set("Izak Alaluf, Izmir List", [makam.BEYATI])
        .set("Hallel VeZimrah, Salonika, 1928", [makam.SABA])
    )
    .set(
      Parsha.VAYISHLACH,
      new Map<string, makam[]>()
        .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.IRAQ])
        .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.IRAQ, makam.SABA])
        .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.IRAQ, makam.SABA])
        .set("TEBELE Pre1888", [makam.IRAQ])
        .set("YAAQOB ABADI-PARSIYA", [makam.BAYAT])
        .set("YISHAQ YEQAR ARGENTINA", [makam.SIGAH])
        .set("ADES: 24793", [makam.IRAQ, makam.SABA])
        .set("Dibre Shelomo S KASSIN Pre1915", [makam.IRAQ, makam.SABA])
        .set("Knis Betesh Geniza List, Aleppo", [makam.IRAQ])
        .set("ABRAHAM DWECK Pre1920", [makam.BAYAT])
        .set("IDELSOHN Pre1923", [makam.IRAQ])
        .set("S SAGIR Laniado", [makam.BAYAT])
        .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.HOSENI])
        .set("ASHEAR list", [makam.IRAQ])
        .set("ASHEAR NOTES 1936-1940", [makam.SIGAH, makam.IRAQ])
        .set("ABRAHAM E SHREM ~1945", [makam.HOSENI])
        .set("Argentina 1947 & Ezra Mishanieh", [makam.IRAQ])
        .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.SABA, makam.SIGAH])
        .set("GABRIEL A SHREM 1964 SUHV", [makam.SABA, makam.SIGAH])
        .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.SIGAH])
        .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.SABA])
        .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.SABA])
        .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.BAYAT])
        .set("BOZO, Ades, Shir Ushbaha 2005", [makam.BAYAT, makam.SIGAH])
        .set("Yishaq Yeranen Halabi", [makam.BAYAT])
        .set("MOSHE AMASH (Shami)", [makam.BAYAT])
        .set("EZRA MASLATON TARAB (Shami)", [makam.BAYAT])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
        .set("Victor Afya, Istanbul List", [makam.ACEM_ASHIRAN])
        .set("Izak Alaluf, Izmir List", [makam.ACEM_ASHIRAN])
        .set("Hallel VeZimrah, Salonika, 1928", [makam.HUZAM])
    )
    .set(
      Parsha.VAYESHEV,
      new Map<string, makam[]>()
        .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.RAHAWI])
        .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.RAHAWI])
        .set("TEBELE Pre1888", [makam.RAHAWI])
        .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.RAHAWI])
        .set("YAAQOB ABADI-PARSIYA", [makam.RAHAWI])
        .set("YISHAQ YEQAR ARGENTINA", [makam.RAHAWI])
        .set("ADES: 24793", [makam.RAHAWI])
        .set("Dibre Shelomo S KASSIN Pre1915", [makam.RAHAWI])
        .set("Knis Betesh Geniza List, Aleppo", [makam.RAHAWI])
        .set("IDELSOHN Pre1923", [makam.RAHAWI])
        .set("S SAGIR Laniado", [makam.NAWAH])
        .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.RAHAWI])
        .set("ASHEAR list", [makam.RAHAWI])
        .set("ASHEAR NOTES 1936-1940", [makam.NAWAH, makam.NAHWAND])
        .set("ABRAHAM E SHREM ~1945", [makam.RAHAWI, makam.NAHWAND])
        .set("Argentina 1947 & Ezra Mishanieh", [makam.RAHAWI])
        .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.RAHAWI])
        .set("GABRIEL A SHREM 1964 SUHV", [makam.RAHAWI, makam.NAHWAND])
        .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.NAWAH])
        .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.NAHWAND])
        .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.NAHWAND])
        .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.NAWAH])
        .set("BOZO, Ades, Shir Ushbaha 2005", [makam.RAHAWI, makam.NAWAH])
        .set("Yishaq Yeranen Halabi", [makam.NAWAH])
        .set("MOSHE AMASH (Shami)", [makam.NAWAH])
        .set("EZRA MASLATON TARAB (Shami)", [makam.NAWAH])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.NAWAH])
        .set("Victor Afya, Istanbul List", [makam.USSAK])
        .set("Izak Alaluf, Izmir List", [makam.ISFAHAN])
        .set("Hallel VeZimrah, Salonika, 1928", [makam.SIGAH])
    )
    .set(
      Parsha.MIKETZ,
      fillMakamTable(
        makamHeaders.get("bereshit").filter(book => book !== "Victor Afya, Istanbul List"),
        [makam.SIGAH],
        new Map<string, makam[]>()
          .set("MOSHE AMASH (Shami)", [makam.RAHAWI])
          .set("EZRA MASLATON TARAB (Shami)", [makam.RAHAWI])
          .set("ABRAHAM SHAMRICHA (Shami)", [makam.RAHAWI])
          .set("Izak Alaluf, Izmir List", [makam.USSAK])
          .set("Hallel VeZimrah, Salonika, 1928", [makam.USSAK])
      )
    )
    .set(
      Parsha.VAYIGASH,
      new Map<string, makam[]>()
        .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.BAYAT])
        .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.BAYAT])
        .set("TEBELE Pre1888", [makam.BAYAT])
        .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.IRAQ, makam.SABA, makam.BAYAT, makam.RAST])
        .set("YAAQOB ABADI-PARSIYA", [makam.SABA])
        .set("YISHAQ YEQAR ARGENTINA", [makam.BAYAT])
        .set("ADES: 24793", [makam.BAYAT])
        .set("Dibre Shelomo S KASSIN Pre1915", [makam.BAYAT])
        .set("Knis Betesh Geniza List, Aleppo", [makam.SABA])
        .set("ABRAHAM DWECK Pre1920", [makam.SABA])
        .set("IDELSOHN Pre1923", [makam.BAYAT])
        .set("S SAGIR Laniado", [makam.SABA])
        .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.MAHOUR])
        .set("ASHEAR list", [makam.BAYAT])
        .set("ASHEAR NOTES 1936-1940", [makam.BAYAT])
        .set("ABRAHAM E SHREM ~1945", [makam.MAHOUR])
        .set("Argentina 1947 & Ezra Mishanieh", [makam.BAYAT])
        .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.BAYAT, makam.SABA])
        .set("GABRIEL A SHREM 1964 SUHV", [makam.BAYAT])
        .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.BAYAT])
        .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.BAYAT])
        .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.BAYAT])
        .set("BOZO, Ades, Shir Ushbaha 2005", [makam.BAYAT])
        .set("Yishaq Yeranen Halabi", [makam.BAYAT, makam.SABA])
        .set("MOSHE AMASH (Shami)", [makam.SIGAH])
        .set("EZRA MASLATON TARAB (Shami)", [makam.SIGAH])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.SIGAH])
        .set("Victor Afya, Istanbul List", [makam.SEGAH])
        .set("Izak Alaluf, Izmir List", [makam.NIHAVEND])
        .set("Hallel VeZimrah, Salonika, 1928", [makam.MUHAYER])
    )
    .set(
      Parsha.VAYECHI,
      fillMakamTable(makamHeaders.get("bereshit"),
        [makam.HIJAZ],
        new Map<string, makam[]>()
          .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.HIJAZ, makam.SABA])
          .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.NAHWAND])
          .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.SHURI])
          .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.NAHWAND])
          .set("MOSHE AMASH (Shami)", [makam.SABA])
          .set("EZRA MASLATON TARAB (Shami)", [makam.SABA])
          .set("ABRAHAM SHAMRICHA (Shami)", [makam.SABA])
          .set("Victor Afya, Istanbul List", [makam.BEYATI])
          .set("Izak Alaluf, Izmir List", [makam.CARGAH])
          .set("Hallel VeZimrah, Salonika, 1928", [makam.AJAM])
      )
    )
    .set(
      Parsha.SHEMOS,
      new Map<string, makam[]>()
        .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.RAST])
        .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.BAYAT, makam.RAST])
        .set("TEBELE Pre1888", [makam.BAYAT])
        .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.BAYAT, makam.RAST])
        .set("YAAQOB ABADI-PARSIYA", [makam.BAYAT])
        .set("YISHAQ YEQAR ARGENTINA", [makam.RAST])
        .set("ADES: 24793", [makam.BAYAT, makam.RAST])
        .set("Dibre Shelomo S KASSIN Pre1915", [makam.BAYAT, makam.RAST])
        .set("Knis Betesh Geniza List, Aleppo", [makam.RAST])
        .set("ABRAHAM DWECK Pre1920", [makam.RAST])
        .set("IDELSOHN Pre1923", [makam.RAST])
        .set("S SAGIR Laniado", [makam.BAYAT])
        .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.HOSENI])
        .set("ASHEAR list", [makam.BAYAT, makam.RAST])
        .set("ASHEAR NOTES 1936-1940", [makam.BAYAT, makam.RAST])
        .set("ABRAHAM E SHREM ~1945", [makam.HOSENI])
        .set("Argentina 1947 & Ezra Mishanieh", [makam.BAYAT, makam.RAST])
        .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.BAYAT, makam.RAST])
        .set("GABRIEL A SHREM 1964 SUHV", [makam.BAYAT, makam.RAST])
        .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.RAST])
        .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.RAST])
        .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.RAST])
        .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.RAST])
        .set("BOZO, Ades, Shir Ushbaha 2005", [makam.BAYAT, makam.RAST])
        .set("Yishaq Yeranen Halabi", [makam.BAYAT])
        .set("MOSHE AMASH (Shami)", [makam.RAST])
        .set("EZRA MASLATON TARAB (Shami)", [makam.RAST])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.RAST])
        .set("Victor Afya, Istanbul List", [makam.NIHAVEND])
        .set("Izak Alaluf, Izmir List", [makam.NIHAVEND])
        .set("Hallel VeZimrah, Greece List, 1926", [makam.BAYATI])
    )
    .set(
      Parsha.VAERA,
      new Map<string, makam[]>()
        .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.SABA])
        .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.HOSENI, makam.NAWAH])
        .set("TEBELE Pre1888", [makam.HOSENI])
        .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.IRAQ, makam.HOSENI, makam.NAWAH])
        .set("YAAQOB ABADI-PARSIYA", [makam.IRAQ, makam.HOSENI])
        .set("YISHAQ YEQAR ARGENTINA", [makam.SIGAH])
        .set("ADES: 24793", [makam.HOSENI, makam.NAWAH])
        .set("Dibre Shelomo S KASSIN Pre1915", [makam.HOSENI, makam.NAWAH])
        .set("Knis Betesh Geniza List, Aleppo", [makam.BAYAT])
        .set("ABRAHAM DWECK Pre1920", [makam.BAYAT])
        .set("IDELSOHN Pre1923", [makam.HOSENI, makam.NAWAH])
        .set("S SAGIR Laniado", [makam.SIGAH])
        .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.SABA])
        .set("ASHEAR list", [makam.SIGAH])
        .set("ASHEAR NOTES 1936-1940", [makam.NAHWAND, makam.BAYAT])
        .set("ABRAHAM E SHREM ~1945", [makam.SABA])
        .set("Argentina 1947 & Ezra Mishanieh", [makam.SIGAH])
        .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.HOSENI, makam.SIGAH])
        .set("GABRIEL A SHREM 1964 SUHV", [makam.HOSENI, makam.RAST])
        .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.BAYAT])
        .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.HOSENI])
        .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.BAYAT])
        .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.SIGAH])
        .set("BOZO, Ades, Shir Ushbaha 2005", [makam.NAWAH, makam.HOSENI])
        .set("Yishaq Yeranen Halabi", [makam.NAWAH])
        .set("MOSHE AMASH (Shami)", [makam.BAYAT])
        .set("EZRA MASLATON TARAB (Shami)", [makam.BAYAT])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
        .set("Victor Afya, Istanbul List", [makam.HICAZ])
        .set("Izak Alaluf, Izmir List", [makam.HICAZ])
        .set("Hallel VeZimrah, Greece List, 1926", [makam.BUSALIQ])
    )
    .set(
      Parsha.BO,
      new Map<string, makam[]>()
        .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.IRAQ])
        .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.IRAQ, makam.RAST])
        .set("TEBELE Pre1888", [makam.IRAQ])
        .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.IRAQ, makam.RAST])
        .set("YAAQOB ABADI-PARSIYA", [makam.SIGAH, makam.RAST])
        .set("YISHAQ YEQAR ARGENTINA", [makam.BAYAT])
        .set("ADES: 24793", [makam.IRAQ, makam.RAST])
        .set("Dibre Shelomo S KASSIN Pre1915", [makam.IRAQ, makam.RAST])
        .set("Knis Betesh Geniza List, Aleppo", [makam.SABA])
        .set("ABRAHAM DWECK Pre1920", [makam.RAHAWI])
        .set("IDELSOHN Pre1923", [makam.IRAQ])
        .set("S SAGIR Laniado", [makam.RAST])
        .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.BAYAT])
        .set("ASHEAR list", [makam.RAST])
        .set("ASHEAR NOTES 1936-1940", [makam.NAWAH, makam.NAHWAND])
        .set("ABRAHAM E SHREM ~1945", [makam.NAHWAND])
        .set("Argentina 1947 & Ezra Mishanieh", [makam.RAST])
        .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.SIGAH, makam.RAST])
        .set("GABRIEL A SHREM 1964 SUHV", [makam.SIGAH])
        .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.SIGAH])
        .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.SIGAH])
        .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.SIGAH])
        .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.NAWAH])
        .set("BOZO, Ades, Shir Ushbaha 2005", [makam.SIGAH])
        .set("Yishaq Yeranen Halabi", [makam.SIGAH])
        .set("MOSHE AMASH (Shami)", [makam.RAST])
        .set("EZRA MASLATON TARAB (Shami)", [makam.RAHAWI])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.NAWAH])
        .set("Victor Afya, Istanbul List", [makam.HUSEYNI])
        .set("Izak Alaluf, Izmir List", [makam.HUSEYNI])
        .set("Hallel VeZimrah, Greece List, 1926", [makam.QARGIGAR])
    )
    .set(Parsha.BESHALACH, fillMakamTable(makamHeaders.get("shemot"),
      [makam.AJAM],
      new Map<string, makam[]>()
        .set("Victor Afya, Istanbul List", [makam.ACEM_ASHIRAN])
        .set("Izak Alaluf, Izmir List", [makam.ACEM_ASHIRAN])
        .set("Hallel VeZimrah, Greece List, 1926", [makam.Q_FARAHNAQ])
    ))
    .set(Parsha.YISRO, fillMakamTable(makamHeaders.get("shemot"),
      [makam.HOSENI],
      new Map<string, makam[]>()
        .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.Q_HOSENI])
        .set("IDELSOHN Pre1923", [makam.SIGAH])
        .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.BAYAT])
        .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.KURD])
        .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.KURD, makam.HOSENI])
        .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.BAYAT])
        .set("BOZO, Ades, Shir Ushbaha 2005", [makam.HOSENI, makam.SIGAH])
        .set("MOSHE AMASH (Shami)", [makam.BAYAT])
        .set("EZRA MASLATON TARAB (Shami)", [makam.BAYAT])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
        .set("Victor Afya, Istanbul List", [makam.MAHUR, makam.SEHNAZ])
        .set("Izak Alaluf, Izmir List", [makam.MAHUR])
        .set("Hallel VeZimrah, Greece List, 1926", [makam.RAST])
    ))
    .set(Parsha.MISHPATIM, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.NAWAH])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.RAST, makam.SABA])
      .set("TEBELE Pre1888", [makam.SABA])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.NAWAH, makam.SABA])
      .set("YAAQOB ABADI-PARSIYA", [makam.NAWAH, makam.SABA])
      .set("YISHAQ YEQAR ARGENTINA", [makam.NAWAH])
      .set("ADES: 24793", [makam.SABA])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.SABA])
      .set("Knis Betesh Geniza List, Aleppo", [makam.NAWAH])
      .set("ABRAHAM DWECK Pre1920", [makam.NAHWAND])
      .set("IDELSOHN Pre1923", [makam.SABA])
      .set("S SAGIR Laniado", [makam.NAWAH])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.RAST, makam.SABA])
      .set("ASHEAR list", [makam.NAWAH])
      .set("ASHEAR NOTES 1936-1940", [makam.BAYAT, makam.NAWAH])
      .set("ABRAHAM E SHREM ~1945", [makam.RAST])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.NAHWAND])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.SABA])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.SABA])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.SABA])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.SABA, makam.ISFAHAN])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.SABA])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.RAST])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.SABA])
      .set("Yishaq Yeranen Halabi", [makam.SABA])
      .set("MOSHE AMASH (Shami)", [makam.SIGAH])
      .set("EZRA MASLATON TARAB (Shami)", [makam.SIGAH])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.SIGAH])
      .set("Victor Afya, Istanbul List", [makam.ARABAN])
      .set("Izak Alaluf, Izmir List", [makam.BEYATI])
      //"Hallel VeZimrah, Greece List, 1926": "Nibah"
    )
    .set(Parsha.TERUMAH, fillMakamTable(makamHeaders.get("shemot"),
      [makam.SABA],
      new Map<string, makam[]>()
        .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.SABA, makam.RAST])
        .set("YAAQOB ABADI-PARSIYA", [makam.SABA, makam.RAST])
        .set("Dibre Shelomo S KASSIN Pre1915", [makam.SABA, makam.MOUHAYAR])
        .set("IDELSOHN Pre1923", [makam.SIGAH])
        .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.SABA, makam.HOSENI])
        .set("ASHEAR NOTES 1936-1940", [makam.BAYAT])
        .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.BAYAT, makam.SABA])
        .set("GABRIEL A SHREM 1964 SUHV", [makam.HOSENI])
        .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.RAST])
        .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.BAYAT, makam.HOSENI])
        .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.BAYAT])
        .set("BOZO, Ades, Shir Ushbaha 2005", [makam.BAYAT, makam.SIGAH])
        .set("Yishaq Yeranen Halabi", [makam.BAYAT])
        .set("MOSHE AMASH (Shami)", [makam.RAST])
        .set("EZRA MASLATON TARAB (Shami)", [makam.BAYAT])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
        .set("Victor Afya, Istanbul List", [makam.BEYATI])
        .set("Izak Alaluf, Izmir List", [makam.SEGAH])
        .set("Hallel VeZimrah, Greece List, 1926", [makam.NAHWAND])
    )
    )
    .set(Parsha.TETZAVEH, fillMakamTable(makamHeaders.get("shemot"), [makam.SIGAH],
      new Map<string, makam[]>()
        .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.SABA, makam.SIGAH])
        .set("MOSHE AMASH (Shami)", [makam.BAYAT])
        .set("EZRA MASLATON TARAB (Shami)", [makam.MAHOUR])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.MAHOUR])
        .set("Victor Afya, Istanbul List", [makam.SEGAH])
        .set("Izak Alaluf, Izmir List", [makam.ISFAHAN])
        .set("Hallel VeZimrah, Greece List, 1926", [makam.Q_SIGAH]))
    )
    .set(Parsha.KI_SISA, fillMakamTable(
      makamHeaders.get("shemot").filter(book => book !== "Hallel VeZimrah, Greece List, 1926"),
      [makam.HIJAZ],
      new Map<string, makam[]>()
        .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.NAHWAND])
        .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.SHURI])
        .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.NAHWAND])
        .set("MOSHE AMASH (Shami)", [makam.SABA])
        .set("EZRA MASLATON TARAB (Shami)", [makam.SABA])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.SABA])
        .set("Victor Afya, Istanbul List", [makam.HICAZ])
        .set("Izak Alaluf, Izmir List", [makam.ARABAN])
      //"Hallel VeZimrah, Greece List, 1926": "Haqaqordo?"
    ))
    .set(Parsha.VAYAKHEL, fillMakamTable(makamHeaders.get("shemot")
      .filter(book => ![
        "M H Elias, SHIR HADASH, Jerusalem, 1930",
        "YOSEF YEHEZKEL Jerusalem 1975",
        "ABRAHAM SHAMRICHA (Shami)",
        "Victor Afya, Istanbul List",
        "Izak Alaluf, Izmir List"
      ].includes(book)), [makam.HOSENI], new Map<string, makam[]>()
        .set("YISHAQ YEQAR ARGENTINA", [makam.SABA])
        .set("S SAGIR Laniado", [makam.BAYAT])
        .set("ASHEAR NOTES 1936-1940", [makam.BAYAT])
        .set("ABRAHAM E SHREM ~1945", [makam.BAYAT])
        .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.BAYAT])
        .set("MOSHE AMASH (Shami)", [makam.AJAM])
        .set("EZRA MASLATON TARAB (Shami)", [makam.MAHOUR])
        .set("Hallel VeZimrah, Greece List, 1926", [makam.BUSTANIGAR]))
    )
    .set(Parsha.PEKUDEI, fillMakamTable(makamHeaders.get("shemot")
      .filter(book => ![
        "YOSEF YEHEZKEL Jerusalem 1975",
        "Victor Afya, Istanbul List",
        "Izak Alaluf, Izmir List"
      ].includes(book)), [makam.NAWAH],
      new Map<string, makam[]>()
        .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.RAST, makam.SABA])
        .set("ABRAHAM E SHREM ~1945", [makam.SABA])
        .set("Argentina 1947 & Ezra Mishanieh", [makam.NAHWAND])
        .set("GABRIEL A SHREM 1964 SUHV", [makam.NAWAH])
        .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.BAYAT])
        .set("MOSHE AMASH (Shami)", [makam.BAYAT])
        .set("EZRA MASLATON TARAB (Shami)", [makam.BAYAT])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
        .set("Hallel VeZimrah, Greece List, 1926", [makam.HUZAM])
    ))
    .set(Parsha.VAYIKRA, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.RAST])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.RAST])
      .set("TEBELE Pre1888", [makam.RAST])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.RAST])
      .set("YAAQOB ABADI-PARSIYA", [makam.RAST])
      .set("YISHAQ YEQAR ARGENTINA", [makam.RAST])
      .set("ADES: 24793", [makam.RAST])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.RAST])
      .set("Knis Betesh Geniza List, Aleppo", [makam.RAST])
      .set("ABRAHAM DWECK Pre1920", [makam.RAST])
      .set("IDELSOHN Pre1923", [makam.RAST])
      .set("S SAGIR Laniado", [makam.RAST])
      .set("ASHEAR list", [makam.RAST])
      .set("ASHEAR NOTES 1936-1940", [makam.RAST])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.RAST])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.RAST])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.RAST])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.RAST])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.RAST])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.RAST])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.RAST])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.RAST])
      .set("Yishaq Yeranen Halabi", [makam.RAST])
      .set("MOSHE AMASH (Shami)", [makam.RAST])
      .set("EZRA MASLATON TARAB (Shami)", [makam.RAST])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.RAST])
      .set("Victor Afya, Istanbul List", [makam.SEBAH])
      .set("Izak Alaluf, Izmir List", [makam.HICAZ])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.SABA])
    )
    .set(Parsha.TZAV, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.IRAQ])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.IRAQ])
      .set("TEBELE Pre1888", [makam.IRAQ])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.RAHAWI, makam.IRAQ])
      .set("YAAQOB ABADI-PARSIYA", [makam.RAHAWI, makam.IRAQ])
      .set("YISHAQ YEQAR ARGENTINA", [makam.RAHAWI])
      .set("ADES: 24793", [makam.IRAQ])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.IRAQ])
      .set("Knis Betesh Geniza List, Aleppo", [makam.RAHAWI])
      .set("ABRAHAM DWECK Pre1920", [makam.RAHAWI])
      .set("IDELSOHN Pre1923", [makam.IRAQ])
      .set("S SAGIR Laniado", [makam.NAWAH])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.RAHAWI])
      .set("ASHEAR list", [makam.RAHAWI])
      .set("ASHEAR NOTES 1936-1940", [makam.BAYAT])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.RAHAWI])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.IRAQ])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.RAHAWI, makam.NAWAH])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.BAYAT])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.IRAQ])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.NAHWAND])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.SIGAH])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.NAWAH])
      .set("Yishaq Yeranen Halabi", [makam.NAWAH])
      .set("MOSHE AMASH (Shami)", [makam.NAWAH])
      .set("EZRA MASLATON TARAB (Shami)", [makam.BAYAT])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
      .set("Victor Afya, Istanbul List", [makam.ISFAHAN, makam.ACEM_ASHIRAN])
      .set("Izak Alaluf, Izmir List", [makam.SEGAH])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.Q_HOSENI])
    )
    .set(Parsha.SHMINI, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.HOSENI])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.HOSENI])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.HOSENI])
      .set("YAAQOB ABADI-PARSIYA", [makam.HOSENI])
      .set("YISHAQ YEQAR ARGENTINA", [makam.HOSENI])
      .set("ADES: 24793", [makam.HOSENI])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.HOSENI])
      .set("Knis Betesh Geniza List, Aleppo", [makam.HOSENI])
      .set("ABRAHAM DWECK Pre1920", [makam.HOSENI])
      .set("IDELSOHN Pre1923", [makam.HOSENI])
      .set("S SAGIR Laniado", [makam.HOSENI])
      .set("ASHEAR list", [makam.HOSENI])
      .set("ASHEAR NOTES 1936-1940", [makam.NAHWAND])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.HOSENI])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.HOSENI])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.HOSENI])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.RAST])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.HOSENI])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.HOSENI])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.BAYAT])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.HOSENI])
      .set("Yishaq Yeranen Halabi", [makam.HOSENI])
      .set("MOSHE AMASH (Shami)", [makam.SABA])
      .set("EZRA MASLATON TARAB (Shami)", [makam.SABA])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.SABA])
      .set("Victor Afya, Istanbul List", [makam.HICAZ])
      .set("Izak Alaluf, Izmir List", [makam.HICAZ])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.BAYATI])
    )
    .set(Parsha.TAZRIA, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.BAYAT])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.BAYAT])
      .set("TEBELE Pre1888", [makam.BAYAT])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.BAYAT])
      .set("YAAQOB ABADI-PARSIYA", [makam.BAYAT])
      .set("YISHAQ YEQAR ARGENTINA", [makam.MEHAYAR])
      .set("ADES: 24793", [makam.BAYAT])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.BAYAT])
      .set("Knis Betesh Geniza List, Aleppo", [makam.BAYAT])
      .set("ABRAHAM DWECK Pre1920", [makam.BAYAT])
      .set("IDELSOHN Pre1923", [makam.BAYAT])
      .set("S SAGIR Laniado", [makam.SIGAH])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.BAYAT])
      .set("ASHEAR list", [makam.SIGAH])
      .set("ASHEAR NOTES 1936-1940", [makam.BAYAT, makam.SIGAH])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.SIGAH])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.BAYAT, makam.RAST])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.BAYAT, makam.SABA])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.BAYAT])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.MEHAYAR])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.SIGAH])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.SABA])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.BAYAT, makam.SABA])
      .set("Yishaq Yeranen Halabi", [makam.SABA])
      .set("MOSHE AMASH (Shami)", [makam.BAYAT])
      .set("EZRA MASLATON TARAB (Shami)", [makam.SIGAH])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
      .set("Victor Afya, Istanbul List", [makam.MAHUR])
      .set("Izak Alaluf, Izmir List", [makam.ACEM_ASHIRAN])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.SUZNIQ])
    )
    .set(Parsha.METZORA, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.IRAQ])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.IRAQ])
      .set("TEBELE Pre1888", [makam.IRAQ])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.RAHAWI])
      .set("YAAQOB ABADI-PARSIYA", [makam.NAWAH])
      .set("YISHAQ YEQAR ARGENTINA", [makam.SIGAH])
      .set("ADES: 24793", [makam.IRAQ])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.IRAQ])
      .set("Knis Betesh Geniza List, Aleppo", [makam.RAHAWI])
      .set("ABRAHAM DWECK Pre1920", [makam.NAHWAND])
      .set("IDELSOHN Pre1923", [makam.IRAQ])
      .set("S SAGIR Laniado", [makam.NAWAH])
      .set("ASHEAR NOTES 1936-1940", [makam.NAHWAND, makam.SIGAH])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.SIGAH])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.SABA, makam.SIGAH])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.NAHWAND, makam.SIGAH])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.SIGAH])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.RAST])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.NAWAH])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.SABA, makam.SIGAH])
      .set("Yishaq Yeranen Halabi", [makam.SABA])
      .set("MOSHE AMASH (Shami)", [makam.RAST])
      .set("EZRA MASLATON TARAB (Shami)", [makam.BAYAT])
      .set("Izak Alaluf, Izmir List", [makam.SEGAH])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.Q_SIGAH])
    )
    .set(Parsha.ACHREI_MOS, fillMakamTable(makamHeaders.get("vayikra")
      .filter(book => !["Izak Alaluf, Izmir List", "Victor Afya, Istanbul List"].includes(book)),
      [makam.HIJAZ],
      new Map<string, makam[]>()
        .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.NAHWAND])
        .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.NAHWAND])
        .set("MOSHE AMASH (Shami)", [makam.SABA])
        .set("EZRA MASLATON TARAB (Shami)", [makam.SABA])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
        .set("Hallel VeZimrah, Greece List, 1926", [makam.NAHOFT])
    ))
    .set(Parsha.KEDOSHIM, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.SABA])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.SABA])
      .set("YAAQOB ABADI-PARSIYA", [makam.IRAQ, makam.SABA])
      .set("YISHAQ YEQAR ARGENTINA", [makam.IRAQ])
      .set("ADES: 24793", [makam.SABA])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.SABA])
      .set("Knis Betesh Geniza List, Aleppo", [makam.SABA])
      .set("ABRAHAM DWECK Pre1920", [makam.SABA])
      .set("IDELSOHN Pre1923", [makam.SABA])
      .set("S SAGIR Laniado", [makam.SABA])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.RAST])
      .set("ASHEAR list", [makam.IRAQ])
      .set("ASHEAR NOTES 1936-1940", [makam.SABA])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.IRAQ])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.SABA])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.SABA])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.RAST])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.SABA])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.SABA])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.BAYAT])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.SABA])
      .set("Yishaq Yeranen Halabi", [makam.SABA])
      .set("MOSHE AMASH (Shami)", [makam.AJAM])
      .set("EZRA MASLATON TARAB (Shami)", [makam.SIGAH])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.SIGAH])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.HIJAZ])
    )
    .set(Parsha.EMOR, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.ASHIRAN])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.ASHIRAN])
      .set("TEBELE Pre1888", [makam.ASHIRAN])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.ASHIRAN, makam.SABA])
      .set("YAAQOB ABADI-PARSIYA", [makam.ASHIRAN])
      .set("YISHAQ YEQAR ARGENTINA", [makam.ASHIRAN])
      .set("ADES: 24793", [makam.ASHIRAN])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.ASHIRAN])
      .set("Knis Betesh Geniza List, Aleppo", [makam.ASHIRAN])
      .set("ABRAHAM DWECK Pre1920", [makam.SIGAH])
      .set("IDELSOHN Pre1923", [makam.ASHIRAN])
      .set("S SAGIR Laniado", [makam.ASHIRAN])
      .set("ASHEAR list", [makam.ASHIRAN])
      .set("ASHEAR NOTES 1936-1940", [makam.SIGAH, makam.HOSENI])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.ASHIRAN])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.SIGAH, makam.HOSENI])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.SIGAH, makam.HOSENI])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.SIGAH])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.OJ])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.HOSENI])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.SIGAH])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.SIGAH, makam.HOSENI])
      .set("Yishaq Yeranen Halabi", [makam.SIGAH])
      .set("MOSHE AMASH (Shami)", [makam.RAST])
      .set("EZRA MASLATON TARAB (Shami)", [makam.RAST])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.RAST])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.BUSALIQ])
    )
    .set(Parsha.BEHAR, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.NAWAH])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.NAWAH])
      .set("TEBELE Pre1888", [makam.NAWAH])
      .set("YAAQOB ABADI-PARSIYA", [makam.NAWAH])
      .set("YISHAQ YEQAR ARGENTINA", [makam.SABA])
      .set("ADES: 24793", [makam.NAWAH])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.NAWAH])
      .set("Knis Betesh Geniza List, Aleppo", [makam.NAWAH])
      .set("ABRAHAM DWECK Pre1920", [makam.NAWAH])
      .set("IDELSOHN Pre1923", [makam.NAWAH])
      .set("S SAGIR Laniado", [makam.NAWAH])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.SABA])
      .set("ASHEAR NOTES 1936-1940", [makam.NAWAH])
      .set("ABRAHAM E SHREM ~1945", [makam.SABA])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.NAWAH])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.NAWAH, makam.SABA])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.BAYAT])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.NAHWAND])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.NAWAH])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.NAWAH])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.NAWAH, makam.SABA])
      .set("Yishaq Yeranen Halabi", [makam.NAWAH])
      .set("MOSHE AMASH (Shami)", [makam.SIGAH])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.AJAM])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.Q_QARGIGAR])
    )
    .set(Parsha.BECHUKOSAI, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.NAWAH])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.NAWAH])
      .set("TEBELE Pre1888", [makam.NAWAH])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.NAWAH])
      .set("YAAQOB ABADI-PARSIYA", [makam.NAWAH])
      .set("YISHAQ YEQAR ARGENTINA", [makam.NAWAH])
      .set("ADES: 24793", [makam.NAWAH])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.RAHAWI])
      .set("Knis Betesh Geniza List, Aleppo", [makam.BAYAT])
      .set("IDELSOHN Pre1923", [makam.NAWAH, makam.BAYAT])
      .set("S SAGIR Laniado", [makam.NAHWAND])
      .set("ASHEAR list", [makam.NAWAH])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.NAHWAND])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.BAYAT])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.NAHWAND])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.NAHWAND])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.KURD])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.SABA])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.RAST])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.NAWAH, makam.BAYAT])
      .set("Yishaq Yeranen Halabi", [makam.BAYAT])
      .set("MOSHE AMASH (Shami)", [makam.BAYAT])
      .set("EZRA MASLATON TARAB (Shami)", [makam.AJAM])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.IRAQ])
    )
    .set(Parsha.BAMIDBAR, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.MEHAYAR])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.MEHAYAR])
      .set("TEBELE Pre1888", [makam.MEHAYAR])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.NAWAH])
      .set("YAAQOB ABADI-PARSIYA", [makam.RAST])
      .set("YISHAQ YEQAR ARGENTINA", [makam.RAST])
      .set("ADES: 24793", [makam.MEHAYAR])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.MEHAYAR, makam.RAST])
      .set("Knis Betesh Geniza List, Aleppo", [makam.RAST])
      .set("IDELSOHN Pre1923", [makam.MEHAYAR])
      .set("S SAGIR Laniado", [makam.RAST])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.RAST])
      .set("ASHEAR list", [makam.MEHAYAR])
      .set("ASHEAR NOTES 1936-1940", [makam.HOSENI, makam.RAST])
      .set("ABRAHAM E SHREM ~1945", [makam.RAST])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.MEHAYAR])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.SABA, makam.RAST])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.RAST])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.RAST])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.RAST])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.RAST])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.BAYAT])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.HOSENI, makam.RAST])
      .set("Yishaq Yeranen Halabi", [makam.BAYAT])
      .set("MOSHE AMASH (Shami)", [makam.RAST, makam.AJAM])
      .set("EZRA MASLATON TARAB (Shami)", [makam.RAST])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.RAST])
      //"Hallel VeZimrah, Greece List, 1926": "Haqqordo?"
    )
    .set(Parsha.NASSO, fillMakamTable(makamHeaders.get("bamidbar")
      .filter(book => book !== "M H Elias, SHIR HADASH, Jerusalem, 1930"),
      [makam.SABA],
      new Map<string, makam[]>()
        .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.HOSENI, makam.SABA])
        .set("GABRIEL A SHREM 1964 SUHV", [makam.RAST, makam.SABA])
        .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.ZANGIRAN])
        .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.HOSENI])
        .set("BOZO, Ades, Shir Ushbaha 2005", [makam.SABA, makam.RAST])
        .set("Yishaq Yeranen Halabi", [makam.HOSENI, makam.SABA])
        .set("MOSHE AMASH (Shami)", [makam.SIGAH])
        .set("EZRA MASLATON TARAB (Shami)", [makam.BAYAT])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
        .set("Hallel VeZimrah, Greece List, 1926", [makam.HIJAZ])
    ))
    .set(Parsha.BEHAALOSCHA, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.HOSENI])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.OJ])
      .set("TEBELE Pre1888", [makam.SIGAH])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.SIGAH, makam.HOSENI])
      .set("YAAQOB ABADI-PARSIYA", [makam.SIGAH])
      .set("YISHAQ YEQAR ARGENTINA", [makam.SIGAH])
      .set("ADES: 24793", [makam.OJ])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.HOSENI])
      .set("Knis Betesh Geniza List, Aleppo", [makam.SIGAH])
      .set("ABRAHAM DWECK Pre1920", [makam.SIGAH])
      .set("IDELSOHN Pre1923", [makam.SIGAH])
      .set("S SAGIR Laniado", [makam.SIGAH])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.SIGAH])
      .set("ASHEAR list", [makam.SIGAH])
      .set("ASHEAR NOTES 1936-1940", [makam.SIGAH])
      .set("ABRAHAM E SHREM ~1945", [makam.SIGAH])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.SIGAH])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.SIGAH])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.SIGAH])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.SIGAH])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.SIGAH])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.SIGAH])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.SIGAH])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.SIGAH])
      .set("Yishaq Yeranen Halabi", [makam.SIGAH])
      .set("MOSHE AMASH (Shami)", [makam.NAWAH])
      .set("EZRA MASLATON TARAB (Shami)", [makam.RAHAWI])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.NAWAH])
      // "Hallel VeZimrah, Greece List, 1926": "Ushaq"
    )
    .set(Parsha.SHLACH, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.IRAQ])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.IRAQ, makam.NAWAH])
      .set("TEBELE Pre1888", [makam.IRAQ])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.IRAQ, makam.NAWAH])
      .set("YAAQOB ABADI-PARSIYA", [makam.NAWAH])
      .set("YISHAQ YEQAR ARGENTINA", [makam.HIJAZ])
      .set("ADES: 24793", [makam.IRAQ, makam.NAWAH])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.IRAQ])
      .set("Knis Betesh Geniza List, Aleppo", [makam.IRAQ])
      .set("ABRAHAM DWECK Pre1920", [makam.HIJAZ])
      .set("IDELSOHN Pre1923", [makam.IRAQ])
      .set("S SAGIR Laniado", [makam.NAWAH])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.HIJAZ])
      .set("ASHEAR list", [makam.IRAQ])
      .set("ASHEAR NOTES 1936-1940", [makam.HIJAZ])
      .set("ABRAHAM E SHREM ~1945", [makam.HIJAZ])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.IRAQ])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.IRAQ, makam.NAWAH])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.HIJAZ])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.NAHWAND])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.SHURI])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.NAWAH])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.NAHWAND])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.HIJAZ, makam.NAHWAND])
      .set("Yishaq Yeranen Halabi", [makam.NAHWAND])
      .set("MOSHE AMASH (Shami)", [makam.SABA])
      .set("EZRA MASLATON TARAB (Shami)", [makam.SABA])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.SABA])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.HUZAM])
    )
    .set(Parsha.KORACH, new Map<string, makam[]>()
      //"TABBUSH Ms NLI 8*7622, Aleppo": "Ḥoseni combined",
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.HOSENI])
      .set("TEBELE Pre1888", [makam.HOSENI])
      //"ELIE SHAUL COHEN FROM AINTAB, ~1880": "Ḥoseni Bayat combined",
      .set("YAAQOB ABADI-PARSIYA", [makam.HOSENI])
      .set("YISHAQ YEQAR ARGENTINA", [makam.HOSENI])
      .set("ADES: 24793", [makam.HOSENI])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.HOSENI])
      //"Knis Betesh Geniza List, Aleppo": "Ḥoseni combined",
      //"ABRAHAM DWECK Pre1920": "Ḥoseni combined",
      .set("IDELSOHN Pre1923", [makam.HOSENI])
      .set("S SAGIR Laniado", [makam.HOSENI])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.HOSENI])
      .set("ASHEAR list", [makam.HOSENI])
      .set("ASHEAR NOTES 1936-1940", [makam.BAYAT])
      .set("ABRAHAM E SHREM ~1945", [makam.NAHWAND])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.HOSENI])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.HOSENI])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.NAHWAND])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.BAYAT])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.HOSENI])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.NAHWAND])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.BAYAT])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.NAHWAND, makam.HOSENI])
      .set("Yishaq Yeranen Halabi", [makam.HOSENI])
      .set("MOSHE AMASH (Shami)", [makam.BAYAT])
      .set("EZRA MASLATON TARAB (Shami)", [makam.SIGAH])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.SIGAH])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.IRAQ])
    )
    .set(Parsha.CHUKAS, new Map<string, makam[]>()
      //"TABBUSH Ms NLI 8*7622, Aleppo": "Ḥoseni combined",
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.HOSENI])
      .set("TEBELE Pre1888", [makam.HOSENI])
      .set("YAAQOB ABADI-PARSIYA", [makam.BAYAT])
      .set("ADES: 24793", [makam.HOSENI])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.RAST])
      .set("IDELSOHN Pre1923", [makam.RAST])
      .set("S SAGIR Laniado", [makam.MAHOUR])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.ASHIRAN])
      .set("ASHEAR NOTES 1936-1940", [makam.BAYAT])
      .set("ABRAHAM E SHREM ~1945", [makam.HOSENI])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.HOSENI])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.RAST])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.HOSENI])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.AJAM])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.RAST])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.RAST, makam.HOSENI])
      .set("Yishaq Yeranen Halabi", [makam.RAST])
      .set("MOSHE AMASH (Shami)", [makam.AJAM])
      .set("EZRA MASLATON TARAB (Shami)", [makam.BAYAT])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.AJAM])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.SUZNIQ])
    )
    .set(Parsha.BALAK, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.BAYAT])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.BAYAT])
      .set("TEBELE Pre1888", [makam.BAYAT])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.BAYAT])
      .set("YISHAQ YEQAR ARGENTINA", [makam.RAST])
      .set("ADES: 24793", [makam.BAYAT])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.BAYAT])
      .set("Knis Betesh Geniza List, Aleppo", [makam.BAYAT])
      .set("ABRAHAM DWECK Pre1920", [makam.BAYAT])
      .set("IDELSOHN Pre1923", [makam.BAYAT])
      .set("S SAGIR Laniado", [makam.BAYAT])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.RAST])
      .set("ASHEAR list", [makam.NAHWAND])
      .set("ASHEAR NOTES 1936-1940", [makam.NAHWAND])
      .set("ABRAHAM E SHREM ~1945", [makam.MAHOUR])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.NAHWAND])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.BAYAT])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.MAHOUR])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.BAYAT])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.BAYAT])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.RAST])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.BAYAT, makam.MAHOUR])
      .set("Yishaq Yeranen Halabi", [makam.BAYAT])
      .set("MOSHE AMASH (Shami)", [makam.SIGAH])
      .set("EZRA MASLATON TARAB (Shami)", [makam.BAYAT])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.SIGAH])
    )
    .set(Parsha.PINCHAS, fillMakamTable(makamHeaders.get("bamidbar"),
      [makam.SABA],
      new Map<string, makam[]>()
        .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.BAYAT])
        .set("ASHEAR NOTES 1936-1940", [makam.SABA, makam.BAYAT])
        .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.BUSTANIGAR])
        .set("Hallel VeZimrah, Greece List, 1926", [makam.MUHAYER])
    ))
    .set(Parsha.MATOS, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.NAWAH])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.NAWAH])
      .set("TEBELE Pre1888", [makam.NAWAH])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.NAWAH])
      .set("YAAQOB ABADI-PARSIYA", [makam.NAWAH])
      .set("YISHAQ YEQAR ARGENTINA", [makam.BAYAT])
      .set("ADES: 24793", [makam.NAWAH])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.NAWAH])
      .set("Knis Betesh Geniza List, Aleppo", [makam.NAWAH])
      .set("ABRAHAM DWECK Pre1920", [makam.NAWAH])
      .set("IDELSOHN Pre1923", [makam.NAWAH])
      .set("S SAGIR Laniado", [makam.NAWAH, makam.NAHWAND])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.RAHAWI])
      .set("ASHEAR list", [makam.NAWAH])
      .set("ASHEAR NOTES 1936-1940", [makam.BAYAT])
      .set("ABRAHAM E SHREM ~1945", [makam.NAHWAND])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.NAHWAND])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.NAWAH])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.RAHAWI, makam.NAHWAND]) // Pizmonim.com[makam.NAWAH, makam.NAHWAND])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.SABA])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.NAHWAND])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.SABA])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.NAWAH])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.NAWAH, makam.NAHWAND])
      .set("Yishaq Yeranen Halabi", [makam.NAWAH])
      .set("MOSHE AMASH (Shami)", [makam.RAST])
      .set("EZRA MASLATON TARAB (Shami)", [makam.MAHOUR])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.SABA])
    )
    .set(Parsha.MASEI, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.SABA])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.SABA])
      .set("TEBELE Pre1888", [makam.SABA])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.SABA])
      .set("YAAQOB ABADI-PARSIYA", [makam.NAHWAND])
      .set("YISHAQ YEQAR ARGENTINA", [makam.NAHWAND])
      .set("ADES: 24793", [makam.SABA])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.MEHAYAR])
      .set("Knis Betesh Geniza List, Aleppo", [makam.SABA])
      .set("IDELSOHN Pre1923", [makam.SABA])
      .set("S SAGIR Laniado", [makam.NAWAH, makam.NAHWAND])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.SABA])
      .set("ASHEAR list", [makam.SABA])
      .set("ASHEAR NOTES 1936-1940", [makam.NAWAH])
      .set("ABRAHAM E SHREM ~1945", [makam.SABA])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.SABA])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.SABA])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.SABA])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.NAHWAND])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.SABA, makam.ISFAHAN])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.NAHWAND])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.NAHWAND])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.BAYAT, makam.SABA])
      .set("Yishaq Yeranen Halabi", [makam.SABA])
      .set("MOSHE AMASH (Shami)", [makam.BAYAT])
      .set("EZRA MASLATON TARAB (Shami)", [makam.BAYAT])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.NAHWAND])
    )
    .set(Parsha.DEVARIM, fillMakamTable(makamHeaders.get("devarim"),
      [makam.HIJAZ],
      new Map<string, makam[]>()
        .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.ZANGIRAN])
        .set("Hallel VeZimrah, Greece List, 1926", [makam.AJAM])
    ))
    .set(Parsha.VAESCHANAN, fillMakamTable(makamHeaders.get("devarim"),
      [makam.HOSENI],
      new Map<string, makam[]>()
        .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.HOSENI, makam.ASHIRAN])
        .set("Knis Betesh Geniza List, Aleppo", [makam.ASHIRAN])
        .set("ABRAHAM DWECK Pre1920", [makam.ASHIRAN])
        .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.BAYAT])
        .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.BAYAT])
        .set("MOSHE AMASH (Shami)", [makam.RAST])
        .set("EZRA MASLATON TARAB (Shami)", [makam.RAST])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.RAST])
        .set("Hallel VeZimrah, Greece List, 1926", [makam.RAST])
    ))
    .set(Parsha.EIKEV, fillMakamTable(makamHeaders.get("devarim").filter(book => book !== "TABBUSH Ms NLI 8*7622, Aleppo"),
      [makam.SIGAH],
      new Map<string, makam[]>()
        .set("YISHAQ YEQAR ARGENTINA", [makam.RAST])
        .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.RAST])
        .set("ASHEAR NOTES 1936-1940", [makam.SIGAH, makam.IRAQ])
        .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.RAST])
        .set("BOZO, Ades, Shir Ushbaha 2005", [makam.SIGAH, makam.IRAQ])
        .set("Hallel VeZimrah, Greece List, 1926", [makam.QARGIGAR])
    ))
    .set(Parsha.REEH, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.IRAQ])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.IRAQ, makam.RAST])
      .set("TEBELE Pre1888", [makam.ASHIRAN])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.IRAQ])
      .set("YAAQOB ABADI-PARSIYA", [makam.RAST])
      .set("YISHAQ YEQAR ARGENTINA", [makam.ASHIRAN])
      .set("ADES: 24793", [makam.IRAQ])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.IRAQ])
      .set("Knis Betesh Geniza List, Aleppo", [makam.SABA])
      .set("ABRAHAM DWECK Pre1920", [makam.SABA])
      .set("IDELSOHN Pre1923", [makam.IRAQ])
      .set("S SAGIR Laniado", [makam.NAHWAND])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.NAWAH])
      .set("ASHEAR list", [makam.ASHIRAN])
      .set("ASHEAR NOTES 1936-1940", [makam.BAYAT])
      .set("ABRAHAM E SHREM ~1945", [makam.BAYAT])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.ASHIRAN])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.SIGAH, makam.RAST])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.RAST])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.RAST])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.RAST])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.RAST])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.BAYAT])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.RAST])
      .set("Yishaq Yeranen Halabi", [makam.RAST])
      .set("MOSHE AMASH (Shami)", [makam.BAYAT])
      .set("EZRA MASLATON TARAB (Shami)", [makam.NAWAH])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.NAWAH])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.Q_HOSENI])
    )
    .set(Parsha.SHOFTIM, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.SABA])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.SABA, makam.SIGAH])
      .set("TEBELE Pre1888", [makam.SABA])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.SIGAH, makam.SABA])
      .set("YAAQOB ABADI-PARSIYA", [makam.SABA])
      .set("YISHAQ YEQAR ARGENTINA", [makam.AJAM])
      .set("ADES: 24793", [makam.SABA, makam.SIGAH])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.SASGAR])
      .set("Knis Betesh Geniza List, Aleppo", [makam.AJAM])
      .set("ABRAHAM DWECK Pre1920", [makam.AJAM])
      .set("IDELSOHN Pre1923", [makam.SIGAH])
      .set("S SAGIR Laniado", [makam.AJAM])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.AJAM])
      .set("ASHEAR list", [makam.SABA])
      .set("ASHEAR NOTES 1936-1940", [makam.AJAM])
      .set("ABRAHAM E SHREM ~1945", [makam.AJAM])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.SABA])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.SABA])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.AJAM])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.AJAM])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.GIRKA])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.SABA, makam.AJAM])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.AJAM])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.SIGAH, makam.AJAM])
      .set("Yishaq Yeranen Halabi", [makam.AJAM])
      .set("MOSHE AMASH (Shami)", [makam.AJAM])
      .set("EZRA MASLATON TARAB (Shami)", [makam.AJAM])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.AJAM])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.HIJAZ])
    )
    .set(Parsha.KI_SEITZEI, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.SABA])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.SABA, makam.RAST])
      .set("TEBELE Pre1888", [makam.SABA])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.RAST, makam.IRAQ, makam.NAWAH])
      .set("YAAQOB ABADI-PARSIYA", [makam.RAST])
      .set("YISHAQ YEQAR ARGENTINA", [makam.SABA])
      .set("ADES: 24793", [makam.SABA, makam.RAST])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.SABA])
      .set("Knis Betesh Geniza List, Aleppo", [makam.RAST])
      .set("ABRAHAM DWECK Pre1920", [makam.NAHWAND])
      .set("IDELSOHN Pre1923", [makam.SABA])
      .set("S SAGIR Laniado", [makam.RAST])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.SABA])
      .set("ASHEAR list", [makam.NAWAH])
      .set("ASHEAR NOTES 1936-1940", [makam.SABA, makam.SIGAH])
      .set("ABRAHAM E SHREM ~1945", [makam.SABA])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.NAHWAND])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.RAST])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.SABA])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.SABA])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.BAYAT, makam.AJAM])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.RAST])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.SABA])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.SABA])
      .set("Yishaq Yeranen Halabi", [makam.SABA])
      .set("MOSHE AMASH (Shami)", [makam.SIGAH])
      .set("EZRA MASLATON TARAB (Shami)", [makam.SIGAH])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.SIGAH])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.BAYATI])
    )
    .set(Parsha.KI_SAVO, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.IRAQ])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.IRAQ])
      .set("TEBELE Pre1888", [makam.IRAQ])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.IRAQ])
      .set("YAAQOB ABADI-PARSIYA", [makam.IRAQ])
      .set("YISHAQ YEQAR ARGENTINA", [makam.NAWAH])
      .set("ADES: 24793", [makam.IRAQ])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.IRAQ])
      .set("Knis Betesh Geniza List, Aleppo", [makam.IRAQ])
      .set("ABRAHAM DWECK Pre1920", [makam.RAST])
      .set("IDELSOHN Pre1923", [makam.IRAQ])
      .set("S SAGIR Laniado", [makam.SIGAH])
      .set("ASHEAR list", [makam.IRAQ])
      .set("ASHEAR NOTES 1936-1940", [makam.NAWAH, makam.SABA, makam.SIGAH])
      .set("ABRAHAM E SHREM ~1945", [makam.SIGAH])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.IRAQ])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.SIGAH])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.SIGAH])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.SIGAH])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.OJ])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.HIJAZ])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.SIGAH])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.SIGAH, makam.IRAQ])
      .set("Yishaq Yeranen Halabi", [makam.SIGAH])
      .set("MOSHE AMASH (Shami)", [makam.SABA])
      .set("EZRA MASLATON TARAB (Shami)", [makam.SABA])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.Q_SIGAH])
    )
    .set(Parsha.NITZAVIM, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.NAWAH])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.NAWAH])
      .set("TEBELE Pre1888", [makam.NAWAH])
      .set("ELIE SHAUL COHEN FROM AINTAB, ~1880", [makam.NAWAH])
      .set("YAAQOB ABADI-PARSIYA", [makam.NAWAH])
      .set("YISHAQ YEQAR ARGENTINA", [makam.RAST])
      .set("ADES: 24793", [makam.NAWAH])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.NAWAH])
      .set("Knis Betesh Geniza List, Aleppo", [makam.NAWAH])
      .set("ABRAHAM DWECK Pre1920", [makam.HIJAZ])
      .set("IDELSOHN Pre1923", [makam.NAWAH])
      .set("S SAGIR Laniado", [makam.NAWAH])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.RAST])
      .set("ASHEAR list", [makam.NAWAH])
      //"ASHEAR NOTES 1936-1940": "Ḥijaz, H/H",
      .set("ABRAHAM E SHREM ~1945", [makam.NAHWAND])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.NAHWAND])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.NAWAH])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.NAHWAND]) //Original Pizmonim.com: ["Nawa", makam.NAHWAND])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.RAST])
      .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.RAST])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.NAHWAND])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.BAYAT])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.NAWAH, makam.NAHWAND])
      .set("Yishaq Yeranen Halabi", [makam.NAWAH])
      .set("MOSHE AMASH (Shami)", [makam.AJAM])
      .set("EZRA MASLATON TARAB (Shami)", [makam.BAYAT])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.SIGAH])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.SABA])
    )
    .set(Parsha.VAYEILECH, new Map<string, makam[]>()
      .set("TABBUSH Ms NLI 8*7622, Aleppo", [makam.NAWAH])
      .set("R COHEN \"SHIR USHBAHA\" Jerusalem, 1905", [makam.NAWAH])
      .set("YAAQOB ABADI-PARSIYA", [makam.RAST])
      .set("YISHAQ YEQAR ARGENTINA", [makam.HIJAZ])
      .set("ADES: 24793", [makam.NAWAH])
      .set("Dibre Shelomo S KASSIN Pre1915", [makam.NAWAH])
      .set("S SAGIR Laniado", [makam.NAWAH])
      .set("M H Elias, SHIR HADASH, Jerusalem, 1930", [makam.HOSENI])
      .set("ASHEAR NOTES 1936-1940", [makam.HOSENI])
      .set("ABRAHAM E SHREM ~1945", [makam.BAYAT, makam.HOSENI])
      .set("Argentina 1947 & Ezra Mishanieh", [makam.AJAM])
      .set("Shire Zimra H S ABOUD Jerusalem, 1950", [makam.RAST])
      .set("GABRIEL A SHREM 1964 SUHV", [makam.HOSENI])
      .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.BAYAT])
      .set("Ish Massliah \"Abia Renanot\" Tunisians", [makam.RAST])
      .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.BAYAT])
      .set("BOZO, Ades, Shir Ushbaha 2005", [makam.RAST, makam.HOSENI])
      .set("Yishaq Yeranen Halabi", [makam.RAST])
      .set("MOSHE AMASH (Shami)", [makam.BAYAT])
      .set("ABRAHAM SHAMRICHA (Shami)", [makam.AJAM])
      .set("Hallel VeZimrah, Greece List, 1926", [makam.HOSENI])
    )
    .set(Parsha.HAAZINU, fillMakamTable(makamHeaders.get("devarim")
      .filter(book => !["M H Elias, SHIR HADASH, Jerusalem, 1930", "ASHEAR NOTES 1936-1940"].includes(book)),
      [makam.HOSENI],
      new Map<string, makam[]>()
        .set("S SAGIR Laniado", [makam.BAYAT])
        .set("ABRAHAM E SHREM ~1945", [makam.BAYAT])
        .set("GABRIEL A SHREM 1964 SUHV", [makam.MEHAYAR])
        .set("D KASSIN/ ISAAC CAIN; RODFE SEDEQ; MEXICO", [makam.BAYAT])
        .set("YOSEF YEHEZKEL Jerusalem 1975", [makam.SHURI])
        .set("Shaare Zimra YANANI Buenos Aires, 01", [makam.BAYAT])
        .set("BOZO, Ades, Shir Ushbaha 2005", [makam.HOSENI, makam.MEHAYAR])
        .set("MOSHE AMASH (Shami)", [makam.AJAM])
        .set("EZRA MASLATON TARAB (Shami)", [makam.AJAM])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.BAYAT])
        .set("Hallel VeZimrah, Greece List, 1926", [makam.NAHWAND])
    ))
  // Parsha.VZOS_HABERACHA is unused

  parshaMap
    .set(Parsha.VAYAKHEL_PEKUDEI,
      cloneMap(parshaMap.get(Parsha.VAYAKHEL),
        new Map<string, makam[]>()
          .set("GABRIEL A SHREM 1964 SUHV", [makam.BAYAT]))
    )
    .set(Parsha.TAZRIA_METZORA,
      cloneMap(parshaMap.get(Parsha.TAZRIA),
        new Map<string, makam[]>()
          .set("GABRIEL A SHREM 1964 SUHV", [makam.SABA]))
    )
    .set(Parsha.ACHREI_MOS_KEDOSHIM,
      cloneMap(parshaMap.get(Parsha.ACHREI_MOS),
        new Map<string, makam[]>()
          .set("GABRIEL A SHREM 1964 SUHV", [makam.BAYAT, makam.HIJAZ]))
    )
    .set(Parsha.BEHAR_BECHUKOSAI,
      cloneMap(parshaMap.get(Parsha.BEHAR),
        new Map<string, makam[]>()
          .set("GABRIEL A SHREM 1964 SUHV", [makam.SABA]))
      // https://pizmonim.com/weekly.php?parasha=behar says when they are combined to do some other things
      // However, he prefaces them with 2020, and the actual Sefarim say otherwise. Curious as to why
    )
    .set(Parsha.CHUKAS_BALAK,
      cloneMap(parshaMap.get(Parsha.CHUKAS),
        new Map<string, makam[]>()
          .set("GABRIEL A SHREM 1964 SUHV", [makam.HOSENI]))
    )
    .set(Parsha.MATOS_MASEI,
      cloneMap(parshaMap.get(Parsha.MATOS),
        new Map<string, makam[]>()
          .set("GABRIEL A SHREM 1964 SUHV", [makam.SABA]))
    )
    .set(Parsha.NITZAVIM_VAYEILECH,
      cloneMap(parshaMap.get(Parsha.NITZAVIM),
        new Map<string, makam[]>()
          .set("GABRIEL A SHREM 1964 SUHV", [makam.HOSENI]))
    )

  if (dayOfWeek === Calendar.SATURDAY) {
    return parshaMap.get(parasha);
  }

  if (dayOfHanukah !== -1) {
    return new Map<number, Map<string, makam[]>>()
      .set(1, new Map<string, makam[]>()
        .set("SASSOON #647 Aleppo, 1850", [makam.RAHAWI])
        .set("GABRIEL A SHREM 1964 SUHV", [makam.RAHAWI])
        .set("ABRAHAM SHAMRICHA (Shami)", [makam.NAWAH]))
      .set(2, new Map<string, makam[]>()
        .set("SASSOON #647 Aleppo, 1850", [makam.IRAQ])
        .set("GABRIEL A SHREM 1964 SUHV", [makam.IRAQ]))
      .set(3, new Map<string, makam[]>()
        .set("SASSOON #647 Aleppo, 1850", [makam.SIGAH])
        .set("GABRIEL A SHREM 1964 SUHV", [makam.SIGAH]))
      .set(4, new Map<string, makam[]>()
        .set("SASSOON #647 Aleppo, 1850", [makam.SABA])
        .set("GABRIEL A SHREM 1964 SUHV", [makam.SABA]))
      .set(5, new Map<string, makam[]>()
        .set("SASSOON #647 Aleppo, 1850", [makam.RAST])
        .set("GABRIEL A SHREM 1964 SUHV", [makam.RAST]))
      .set(6, new Map<string, makam[]>()
        .set("GABRIEL A SHREM 1964 SUHV", [makam.NAHWAND]))
      .set(7, new Map<string, makam[]>()
        .set("GABRIEL A SHREM 1964 SUHV", [makam.SIGAH]))
      .set(8, new Map<string, makam[]>()
        .set("GABRIEL A SHREM 1964 SUHV", [makam.BAYAT]))
      .get(dayOfHanukah) || new Map<string, makam[]>()
  }

  return new Map<string, makam[]>()
}

function fillMakamTable(table: string[], makam: (makam)[], exceptions: Map<string, makam[]>): Map<string, makam[]> {
  const parashaMap = new Map<string, makam[]>();
  for (let index = 0; index < table.length; index++) {
    const element = table[index];
    if (exceptions.has(element))
      parashaMap.set(element, exceptions.get(element));
    else
      parashaMap.set(element, makam);
  }
  return parashaMap;
}

function cloneMap(map: Map<string, makam[]>,
  exceptions: Map<string, makam[]>): Map<string, makam[]> {
  const clonedMap = new Map<string, makam[]>();
  for (let index = 0; index < map.keys().length; index++) {
    const element = map.keys()[index];
    if (exceptions.has(element))
      clonedMap.set(element, exceptions.get(element));
    else
      clonedMap.set(element, map.get(element));
  }

  return clonedMap;
}