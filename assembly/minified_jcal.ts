/**
 * java.util.Calendar
 */
export namespace Calendar {
    export const JANUARY: i32 = 1;
    export const FEBRUARY: i32 = 2;
    export const MARCH: i32 = 3;
    export const APRIL: i32 = 4;
    export const MAY: i32 = 5;
    export const JUNE: i32 = 6;
    export const JULY: i32 = 7;
    export const AUGUST: i32 = 8;
    export const SEPTEMBER: i32 = 9;
    export const OCTOBER: i32 = 10;
    export const NOVEMBER: i32 = 11;
    export const DECEMBER: i32 = 12;

    export const SUNDAY: i32 = 1;
    export const MONDAY: i32 = 2;
    export const TUESDAY: i32 = 3;
    export const WEDNESDAY: i32 = 4;
    export const THURSDAY: i32 = 5;
    export const FRIDAY: i32 = 6;
    export const SATURDAY: i32 = 7;

    export const DATE: i32 = 5;
    export const MONTH: i32 = 2;
    export const YEAR: i32 = 1;
}

export enum Parsha {
    /** NONE - A week without any <em>parsha</em> such as <em>Shabbos Chol Hamoed</em> */
    NONE,
    BERESHIS, NOACH, LECH_LECHA, VAYERA, CHAYEI_SARA, TOLDOS, VAYETZEI,
    VAYISHLACH, VAYESHEV, MIKETZ, VAYIGASH, VAYECHI, SHEMOS, VAERA, BO,
    BESHALACH, YISRO, MISHPATIM, TERUMAH, TETZAVEH, KI_SISA, VAYAKHEL,
    PEKUDEI, VAYIKRA, TZAV, SHMINI, TAZRIA, METZORA, ACHREI_MOS, KEDOSHIM,
    EMOR, BEHAR, BECHUKOSAI, BAMIDBAR, NASSO, BEHAALOSCHA, SHLACH, KORACH,
    CHUKAS, BALAK, PINCHAS, MATOS, MASEI, DEVARIM, VAESCHANAN, EIKEV,
    REEH, SHOFTIM, KI_SEITZEI, KI_SAVO, NITZAVIM, VAYEILECH, HAAZINU,
    VZOS_HABERACHA,
    /** The double parsha of Vayakhel &amp; Peudei */
    VAYAKHEL_PEKUDEI,
    /** The double <em>parsha</em> of Tazria &amp; Metzora */
    TAZRIA_METZORA,
    /** The double <em>parsha</em> of Achrei Mos &amp; Kedoshim */
    ACHREI_MOS_KEDOSHIM,
    /** The double <em>parsha</em> of Behar &amp; Bechukosai */
    BEHAR_BECHUKOSAI,
    /** The double <em>parsha</em> of Chukas &amp; Balak */
    CHUKAS_BALAK,
    /** The double <em>parsha</em> of Matos &amp; Masei */
    MATOS_MASEI,
    /** The double <em>parsha</em> of Nitzavim &amp; Vayelech */
    NITZAVIM_VAYEILECH,
    /** The special <em>parsha</em> of Shekalim */
    SHKALIM,
    /** The special <em>parsha</em> of Zachor */
    ZACHOR,
    /** The special <em>parsha</em> of Para */
    PARA,
    /** The special <em>parsha</em> of Hachodesh */
    HACHODESH,
    SHUVA,
    SHIRA,
    HAGADOL,
    CHAZON,
    NACHAMU,
  }

export class JewishCalendar {
    /** The 14th day of Nisan, the day before of Pesach (Passover). */
    public static readonly EREV_PESACH: i32 = 0;

    /** The holiday of Pesach (Passover) on the 15th (and 16th out of Israel) day of Nisan. */
    public static readonly PESACH: i32 = 1;

    /** Chol Hamoed (interim days) of Pesach (Passover) */
    public static readonly CHOL_HAMOED_PESACH: i32 = 2;

    /** Pesach Sheni, the 14th day of Iyar, a minor holiday. */
    public static readonly PESACH_SHENI: i32 = 3;

    /** Erev Shavuos (the day before Shavuos), the 5th of Sivan */
    public static readonly EREV_SHAVUOS: i32 = 4;

    /** Shavuos (Pentecost), the 6th of Sivan */
    public static readonly SHAVUOS: i32 = 5;

    /** The fast of the 17th day of Tamuz */
    public static readonly SEVENTEEN_OF_TAMMUZ: i32 = 6;

    /** The fast of the 9th of Av */
    public static readonly TISHA_BEAV: i32 = 7;

    /** The 15th day of Av, a minor holiday */
    public static readonly TU_BEAV: i32 = 8;

    /** Erev Rosh Hashana (the day before Rosh Hashana), the 29th of Elul */
    public static readonly EREV_ROSH_HASHANA: i32 = 9;

    /** Rosh Hashana, the first of Tishrei. */
    public static readonly ROSH_HASHANA: i32 = 10;

    /** The fast of Gedalyah, the 3rd of Tishrei. */
    public static readonly FAST_OF_GEDALYAH: i32 = 11;

    /** The 9th day of Tishrei, the day before of Yom Kippur. */
    public static readonly EREV_YOM_KIPPUR: i32 = 12;

    /** The holiday of Yom Kippur, the 10th day of Tishrei */
    public static readonly YOM_KIPPUR: i32 = 13;

    /** The 14th day of Tishrei, the day before of Succos/Sukkos (Tabernacles). */
    public static readonly EREV_SUCCOS: i32 = 14;

    /** The holiday of Succos/Sukkos (Tabernacles), the 15th (and 16th out of Israel) day of Tishrei */
    public static readonly SUCCOS: i32 = 15;

    /** Chol Hamoed (interim days) of Succos/Sukkos (Tabernacles) */
    public static readonly CHOL_HAMOED_SUCCOS: i32 = 16;

    /** Hoshana Rabba, the 7th day of Succos/Sukkos that occurs on the 21st of Tishrei. */
    public static readonly HOSHANA_RABBA: i32 = 17;

    /** Shmini Atzeres, the 8th day of Succos/Sukkos is an independent holiday that occurs on the 22nd of Tishrei. */
    public static readonly SHEMINI_ATZERES: i32 = 18;

    /** Simchas Torah, the 9th day of Succos/Sukkos, or the second day of Shmini Atzeres that is celebrated
     * {@link #getInIsrael() out of Israel} on the 23rd of Tishrei.
     */
    public static readonly SIMCHAS_TORAH: i32 = 19;

    // public static final int EREV_CHANUKAH = 20;// probably remove this

    /** The holiday of Chanukah. 8 days starting on the 25th day Kislev. */
    public static readonly CHANUKAH: i32 = 21;

    /** The fast of the 10th day of Teves. */
    public static readonly TENTH_OF_TEVES: i32 = 22;

    /** Tu Bishvat on the 15th day of Shevat, a minor holiday. */
    public static readonly TU_BESHVAT: i32 = 23;

    /** The fast of Esther, usually on the 13th day of Adar (or Adar II on leap years). It is earlier on some years. */
    public static readonly FAST_OF_ESTHER: i32 = 24;

    /** The holiday of Purim on the 14th day of Adar (or Adar II on leap years). */
    public static readonly PURIM: i32 = 25;

    /** The holiday of Shushan Purim on the 15th day of Adar (or Adar II on leap years). */
    public static readonly SHUSHAN_PURIM: i32 = 26;

    /** The holiday of Purim Katan on the 14th day of Adar I on a leap year when Purim is on Adar II, a minor holiday. */
    public static readonly PURIM_KATAN: i32 = 27;

    /**
     * Rosh Chodesh, the new moon on the first day of the Jewish month, and the 30th day of the previous month in the
     * case of a month with 30 days.
     */
    public static readonly ROSH_CHODESH: i32 = 28;

    /** Yom HaShoah, Holocaust Remembrance Day, usually held on the 27th of Nisan. If it falls on a Friday, it is moved
     * to the 26th, and if it falls on a Sunday it is moved to the 28th. A {@link #isUseModernHolidays() modern holiday}.
     */
    public static readonly YOM_HASHOAH: i32 = 29;

    /**
     * Yom HaZikaron, Israeli Memorial Day, held a day before Yom Ha'atzmaut.  A {@link #isUseModernHolidays() modern holiday}.
     */
    public static readonly YOM_HAZIKARON: i32 = 30;

    /** Yom Ha'atzmaut, Israel Independence Day, the 5th of Iyar, but if it occurs on a Friday or Saturday, the holiday is
     * moved back to Thursday, the 3rd of 4th of Iyar, and if it falls on a Monday, it is moved forward to Tuesday the
     * 6th of Iyar.  A {@link #isUseModernHolidays() modern holiday}. */
    public static readonly YOM_HAATZMAUT: i32 = 31;

    /**
     * Yom Yerushalayim or Jerusalem Day, on 28 Iyar. A {@link #isUseModernHolidays() modern holiday}.
     */
    public static readonly YOM_YERUSHALAYIM: i32 = 32;

    /** The 33rd day of the Omer, the 18th of Iyar, a minor holiday. */
    public static readonly LAG_BAOMER: i32 = 33;

    /** The holiday of Purim Katan on the 15th day of Adar I on a leap year when Purim is on Adar II, a minor holiday. */
    public static readonly SHUSHAN_PURIM_KATAN: i32 = 34;
}