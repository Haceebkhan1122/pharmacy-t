import FaqsTerms from '@/components/faqsTerm/FaqsTerm'
import Footer from '@/components/footer/Footer'
import NavSwitcher from '@/components/navswitcher/NavSwitcher';
import PageLoaderWrapper from '@/components/pageLoaderWrapper/PageLoaderWrapper'
import React from 'react'

export default async function TermsCondition({ params }) {
    const { locale = "en" } = params || {};

    // const data = locale === "ur" ? urData : enData;

    let data;
    if (locale === "ur") {
        data = (await import("@/app/data/ur.json")).default;
    } else {
        data = (await import("@/app/data/en.json")).default;
    }

    return (
        <div>
            <PageLoaderWrapper>
                <div className="">
                    <FaqsTerms data={data} />
                </div>
            </PageLoaderWrapper>
        </div>
    )
}

