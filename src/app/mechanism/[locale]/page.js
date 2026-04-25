
import { renderWidget } from "@/utils/common";
import { mechanismPageTirzee } from "@/utils/endpoint";
import { Suspense } from "react";
import Loader from "@/components/loader/Loader";

export const dynamic = "force-dynamic";

async function getMechanismPageWidgets() {
  const apiLocale = 1;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000); // 5s timeout

    const API_URL = `${process.env.NEXT_PUBLIC_BASE_URL_PAGES}/${mechanismPageTirzee}`;

    const res = await fetch(API_URL, {
      method: "GET",
      headers: {
        platform: "web",
        locale: apiLocale.toString(),
      },
      // 🔥 Always fetch fresh data at runtime
      cache: "no-store",
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res || res.status !== 200) {
      console.warn(`API fetch failed with status: ${res?.status}`);
      return {}; // fallback
    }

    const json = await res.json();
    return json?.data || {};
  } catch (err) {
    console.error("Error fetching mechanism page widgets:", err?.message || err);
    return {};
  }
}

export default async function LocalePage({ params }) {
  // Fetch widgets from API
  const mechanismPageWidgets = await getMechanismPageWidgets();
  const widgets = Array.isArray(mechanismPageWidgets?.widgets)
    ? mechanismPageWidgets.widgets
    : [];
  return (
    <div>
      <section style={{ backgroundColor: "#fff" }}>
        <Suspense fallback={<Loader />}>
          {widgets?.length === 0 && <Loader />}

          {widgets?.length > 0 &&
            widgets?.map((item, index) => {
              if (!item || !item.key_type) return null; // skip invalid items
              const key = item.id || index; // use id if available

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
