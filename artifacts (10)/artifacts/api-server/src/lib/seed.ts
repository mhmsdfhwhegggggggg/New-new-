import { db, packagesTable } from "@workspace/db";
import { count } from "drizzle-orm";

const CORRECT_PACKAGES = [
  { country: 'الإمارات', flag: '🇦🇪', currency: 'AED', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '3,000',  dailyProfit: '1,100', totalReturn: '66,000',  duration: '60 يوم', popular: false },
  { country: 'الإمارات', flag: '🇦🇪', currency: 'AED', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '5,000',  dailyProfit: '1,650', totalReturn: '99,000',  duration: '60 يوم', popular: true  },
  { country: 'الإمارات', flag: '🇦🇪', currency: 'AED', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '7,000',  dailyProfit: '2,000', totalReturn: '120,000', duration: '60 يوم', popular: false },
  { country: 'الإمارات', flag: '🇦🇪', currency: 'AED', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '10,000', dailyProfit: '3,900', totalReturn: '234,000', duration: '60 يوم', popular: false },
  { country: 'الإمارات', flag: '🇦🇪', currency: 'AED', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '15,000', dailyProfit: '5,750', totalReturn: '345,000', duration: '60 يوم', popular: false },

  { country: 'الكويت', flag: '🇰🇼', currency: 'KWD', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '410',   dailyProfit: '180', totalReturn: '10,800', duration: '60 يوم', popular: false },
  { country: 'الكويت', flag: '🇰🇼', currency: 'KWD', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '575',   dailyProfit: '210', totalReturn: '12,600', duration: '60 يوم', popular: true  },
  { country: 'الكويت', flag: '🇰🇼', currency: 'KWD', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '822',   dailyProfit: '350', totalReturn: '21,000', duration: '60 يوم', popular: false },
  { country: 'الكويت', flag: '🇰🇼', currency: 'KWD', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '1,230', dailyProfit: '500', totalReturn: '30,000', duration: '60 يوم', popular: false },

  { country: 'قطر',    flag: '🇶🇦', currency: 'QAR', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '3,000',  dailyProfit: '1,680', totalReturn: '100,800', duration: '60 يوم', popular: false },
  { country: 'قطر',    flag: '🇶🇦', currency: 'QAR', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '4,000',  dailyProfit: '2,400', totalReturn: '144,000', duration: '60 يوم', popular: true  },
  { country: 'قطر',    flag: '🇶🇦', currency: 'QAR', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '5,000',  dailyProfit: '3,250', totalReturn: '195,000', duration: '60 يوم', popular: false },
  { country: 'قطر',    flag: '🇶🇦', currency: 'QAR', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '10,000', dailyProfit: '4,900', totalReturn: '294,000', duration: '60 يوم', popular: false },
  { country: 'قطر',    flag: '🇶🇦', currency: 'QAR', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '15,000', dailyProfit: '7,200', totalReturn: '432,000', duration: '60 يوم', popular: false },

  { country: 'السعودية', flag: '🇸🇦', currency: 'SAR', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '3,000',  dailyProfit: '1,000', totalReturn: '60,000',  duration: '60 يوم', popular: false },
  { country: 'السعودية', flag: '🇸🇦', currency: 'SAR', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '5,000',  dailyProfit: '1,800', totalReturn: '108,000', duration: '60 يوم', popular: true  },
  { country: 'السعودية', flag: '🇸🇦', currency: 'SAR', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '7,000',  dailyProfit: '2,200', totalReturn: '132,000', duration: '60 يوم', popular: false },
  { country: 'السعودية', flag: '🇸🇦', currency: 'SAR', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '10,000', dailyProfit: '3,700', totalReturn: '222,000', duration: '60 يوم', popular: false },
  { country: 'السعودية', flag: '🇸🇦', currency: 'SAR', subtitle: 'أرباح يومية مضمونة - 60 يوماً', capital: '15,000', dailyProfit: '4,750', totalReturn: '285,000', duration: '60 يوم', popular: false },
];

export async function seedPackages() {
  try {
    const [{ value: total }] = await db.select({ value: count() }).from(packagesTable);
    if (Number(total) >= 19) return;

    await db.delete(packagesTable);
    await db.insert(packagesTable).values(CORRECT_PACKAGES);
    console.log(`[seed] Inserted ${CORRECT_PACKAGES.length} packages.`);
  } catch (err) {
    console.error("[seed] Failed to seed packages:", err);
  }
}
