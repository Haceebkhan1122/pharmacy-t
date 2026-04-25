// import DoseCalculation from "@/components/doseCalculation/DoseCalculation";
import { renderWidget } from "@/utils/common";
import { homePageTirzee, researchPageTirzee, videoPageTirzee } from "@/utils/endpoint";
import { Suspense } from "react";
import Loader from "@/components/loader/Loader";
import axios from "axios";

// 🔥 IMPORTANT FIX — force dynamic rendering instead of static
export const dynamic = "force-dynamic";

// Optional: if you want ISR instead of full dynamic, comment above and use this
// export const revalidate = 0;

async function getHomePageWidgets() {
  const apiLocale = 1;

  try {
    const API_URL = `${process.env.NEXT_PUBLIC_BASE_URL_PAGES}/${videoPageTirzee}`;

    const res = await axios.get(API_URL, {
      headers: {
        platform: "web",
        locale: apiLocale.toString(),
      },
    });

    return res.data?.data || {};
  } catch (err) {
    console.error("Error fetching home page widgets:", err.message);
  }
  return {};
}

export default async function LocalePage({ params }) {
  const homePageWidgets = await getHomePageWidgets();

  const widgets = Array.isArray(homePageWidgets?.widgets)
    ? homePageWidgets.widgets
    : [];
  
  
  return (
    <div>
      <section style={{ backgroundColor: "#fff" }}>
        <Suspense fallback={<Loader />}>
          {widgets?.length === 0 && <Loader />}
          {widgets?.length > 0 &&
            widgets?.map((item, index) => {
              if (!item || !item.key_type) return null;
              const key = item.id || index;
              return (
                <div key={key}>
                  {renderWidget(item.key_type, item, index)}
                </div>
              );
            })}
        </Suspense>
      </section>
    </div>
  );
}
