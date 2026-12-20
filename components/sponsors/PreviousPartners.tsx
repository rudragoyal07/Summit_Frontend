import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import styles from "./PreviousPartners.module.css";

const base = "/images/sponsors/";

// Reading order follows the previous edition's partner board, independent of file numbering.
const partners: [name: string, file: string, layout?: string][] = [
  ["NABARD", "PP_1.png"],
  ["Balmer Lawrie & Co. Ltd.", "previous/balmer-lawrie.png"],
  ["SIDBI", "PP_18.png"],
  ["HiLabs", "previous/hilabs.svg"],
  ["Neurobots", "previous/neurobots.jpeg", "neurobots"],
  ["CoreOps.AI", "previous/coreops.svg"],
  ["Hindustan Petroleum", "previous/hpcl.svg"],
  ["FitFeast", "PP_15.png"],
  ["StartupFlora", "previous/startupflora.png", "flora"],

  ["GAIL", "previous/gail.svg"],
  ["Bharat Electronics", "previous/bel.svg"],
  ["Qoneqt", "PP_14.png"],
  ["StartupNews.fyi", "previous/startupnews.png"],
  ["Paytm Travel", "previous/paytm-travel.svg", "paytm"],
  ["State Bank of India", "previous/sbi.svg"],
  ["Odoo", "PP_9.png"],
  ["Unstop", "previous/unstop.svg"],
  ["Vrishvrindaa", "previous/vrishvrindaa.png"],

  ["Startup Success Stories", "previous/startup-success-stories.png"],
  ["Threadent", "previous/threadent.png", "full"],
  ["Golden lion in a turquoise circular seal", "previous/lion-emblem.png", "full"],
  ["Amar Ujala", "PP_12.png"],
  ["Grant Thornton", "previous/grant-thornton.svg", "grant"],
  ["Blue Dart DHL", "PP_10.png"],
  ["Rinex", "previous/rinex.png"],
  ["Oneindia", "previous/oneindia.svg"],
  ["Young Indians", "previous/yi.png"],

  ["StartupTimes", "previous/startuptimes.png"],
  ["AbhiBus", "PP_4.png"],
  ["ABP News", "previous/abp.png"],
  ["InterviewBuddy", "previous/interviewbuddy.svg"],
  ["Goodreturns", "previous/goodreturns.svg"],
  ["Startup Pedia", "previous/startup-pedia.webp"],
  ["Amazon Web Services", "PP_2.png"],
  ["Jyesta Corporate Entity", "previous/jyesta.png"],
  ["Louis Stitch", "previous/louis-stitch.png", "full"],

  ["Portronics", "PP_3.png"],
  ["Unicorn India Ventures", "previous/unicorn.png", "unicorn"],
  ["National Health Authority", "previous/nha.jpeg", "health"],
  ["WOW Skin Science", "previous/wow.webp"],
  ["Kernex Microsystems", "previous/kernex.png"],
  ["INDmoney", "PP_13.png"],
  ["5paisa", "PP_17.png"],
  ["Imperier Holdings", "previous/imperier.png", "imperier"],
  ["Neelgagan", "previous/neelgagan.png", "neelgagan"],
];

export default function PreviousPartners() {
  return (
    <section
      id="previous-partners"
      aria-labelledby="previous-partners-heading"
      className={`${styles.section} mt-14 scroll-mt-28`}
    >
      <h2
        id="previous-partners-heading"
        className="text-center font-satoshi text-[28px] font-bold text-white sm:text-[36px]"
      >
        Previous Partners
      </h2>

      <Reveal className={`${styles.tile} ${styles.lead}`}>
        <Image src={base + "previous/inmobi.svg"} alt="InMobi Advertising" width={168} height={51} unoptimized />
        <Image src={base + "previous/glance.webp"} alt="Glance" width={278} height={80} unoptimized />
      </Reveal>

      <ul className={styles.grid}>
        {partners.map(([name, file, layout], index) => (
          <Reveal as="li" key={file} delay={(index % 9) * 0.02} className={styles.tile}>
            <div className={`${styles.mark} ${layout ? styles[layout] : ""}`}>
              {layout === "neelgagan" && (
                <Image src={base + "previous/neelgagan-symbol.png"} alt="" width={64} height={64} unoptimized />
              )}
              <Image src={base + file} alt={name} width={280} height={120} unoptimized />
              {layout === "flora" && <span aria-hidden="true">StartupFlora</span>}
              {layout === "paytm" && <span aria-hidden="true">travel</span>}
              {layout === "imperier" && <span aria-hidden="true">Imperier<br />Holdings</span>}
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
