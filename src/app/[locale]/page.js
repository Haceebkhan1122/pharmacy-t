import { renderWidget } from "@/utils/common";
import { homePageTirzee } from "@/utils/endpoint";
import { Suspense } from "react";
import Loader from "@/components/loader/Loader";

export const dynamic = "force-dynamic";

async function getHomePageWidgets() {
  const apiLocale = 1;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const API_URL = `${process.env.NEXT_PUBLIC_BASE_URL_PAGES}/${homePageTirzee}`;

    const res = await fetch(API_URL, {
      method: "GET",
      headers: {
        platform: "web",
        locale: apiLocale.toString(),
      },
      cache: "no-store",
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res || res.status !== 200) {
      console.warn(`API fetch failed with status: ${res?.status}`);
      return {};
    }

    const json = await res.json();
    return json?.data || {};
  } catch (err) {
    console.error("Error fetching home page widgets:", err?.message || err);
    return {};
  }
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
