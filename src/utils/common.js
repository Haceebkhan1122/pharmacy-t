import React from "react";
import dynamic from "next/dynamic";
import Banner from "@/components/researchStudiesComponents/banner/Banner";
import ResearchStudies from "@/components/researchStudiesComponents/researchStudies/ResearchStudies";
import CTA from "@/components/researchStudiesComponents/cta/Cta";
import VideoSection from "@/components/videoSectionSemP/VideoSection";
const BannerHome = dynamic(() => import('@/components/banner/Banner').then((module) => module.default));
const Slides = dynamic(() => import('@/components/slides/Slides').then((module) => module.default));
const TirzeeHero = dynamic(() => import('@/components/tirzeeHero/TirzeeHero').then((module) => module.default));
const AboutTirzee = dynamic(() => import('@/components/aboutTirzee/AboutTirzee').then((module) => module.default));
const TirzeeHowItWorks = dynamic(() => import('@/components/howWorksTirzee/HowTirzeeWorks').then((module) => module.default));
const Howitworks = dynamic(() => import('@/components/howitworks/Howitworks').then((module) => module.default));
const Diabetologist = dynamic(() => import('@/components/diabetologist/Diabetologist').then((module) => module.default));
const YourPathSliderSection = dynamic(() => import('@/components/yourPathSliderSection/YourPathSliderSection').then((module) => module.default));
const ScientificEvidence = dynamic(() => import('@/components/scientificEvidence/ScientificEvidence').then((module) => module.default));
const BmiCalculator = dynamic(() => import('@/components/bmiCalculator/BmiCalculator').then((module) => module.default));
const Faqs = dynamic(() => import('@/components/faqs/Faqs').then((module) => module.default));
const CitationsHome = dynamic(() => import('@/components/citationsHome/CitationsHome').then((module) => module.default));

const BannerMechanism = dynamic(() => import('@/components/mechanismOfActionComponents/banner/Banner').then((module) => module.default));
const SlidesMechanism = dynamic(() => import('@/components/slides/Slides').then((module) => module.default));
const MechanismHero = dynamic(() => import('@/components/mechanismOfActionComponents/mechanismHero/MechanismHero').then((module) => module.default));
const ReceptorActivation = dynamic(() => import('@/components/mechanismOfActionComponents/receptorActivation/ReceptorActivation').then((module) => module.default));
const IntegratedEffects = dynamic(() => import('@/components/mechanismOfActionComponents/IntegratedEffects/IntegratedEffects').then((module) => module.default));
const MetabolicEffect = dynamic(() => import('@/components/mechanismOfActionComponents/metabolicEffect/MetabolicEffect').then((module) => module.default));
const DrugDelivery = dynamic(() => import('@/components/mechanismOfActionComponents/drugDelivery/DrugDelivery').then((module) => module.default));
const CtaMechanism = dynamic(() => import('@/components/mechanismOfActionComponents/cta/Cta').then((module) => module.default));

const ProvenBanner = dynamic(() => import('@/components/provenResultComponents/banner/Banner').then((module) => module.default));
const ProvenSlides = dynamic(() => import('@/components/provenResultComponents/slides/Slides').then((module) => module.default));
const ProvenRapidRiseInDiabetes = dynamic(() => import('@/components/provenResultComponents/rapidRiseInDiabetes/RapidRiseInDiabetes').then((module) => module.default));
const ProvenObesityResults = dynamic(() => import('@/components/provenResultComponents/obesityResults/ObesityResults').then((module) => module.default));
const ProvenFrameworkForObesity = dynamic(() => import('@/components/provenResultComponents/frameworkForObesity/FrameworkForObesity').then((module) => module.default));
const ProvenEasoFramework = dynamic(() => import('@/components/provenResultComponents/EasoFramework/EasoFramework').then((module) => module.default));
const ProvenTreatmentAlgorithm = dynamic(() => import('@/components/provenResultComponents/tratmentAlgorithm/TreatmentAlgorithm').then((module) => module.default));
const ProvenComplementoryActions = dynamic(() => import('@/components/provenResultComponents/complementoryActions/ComplementoryActions').then((module) => module.default));
const ProvenPatientProfile = dynamic(() => import('@/components/provenResultComponents/patientProfiles/PatientProfiles').then((module) => module.default));
const ProvenDosageGuideline = dynamic(() => import('@/components/provenResultComponents/dosageGuideline/DosageGuideline').then((module) => module.default));
const ProvenAutoInjector = dynamic(() => import('@/components/provenResultComponents/autoInjector/AutoInjector').then((module) => module.default));
const ProvenMedicines = dynamic(() => import('@/components/provenResultComponents/medicines/Medicines').then((module) => module.default));
const ProvenCitations = dynamic(() => import('@/components/provenResultComponents/citations/Citations').then((module) => module.default));

const PatientBanner = dynamic(() => import('@/components/patientToolkitComponents/banner/Banner').then((module) => module.default));
const PatientSlider = dynamic(() => import('@/components/patientToolkitComponents/slides/Slides').then((module) => module.default));
const PatientKnowYourTirzee = dynamic(() => import('@/components/patientToolkitComponents/knowYourTirzee/KnowYourTirzee').then((module) => module.default));
const PatientToolkitHero = dynamic(() => import('@/components/patientToolkitComponents/toolkitHero/ToolkitHero').then((module) => module.default));
const PatientYourPathSlider = dynamic(() => import('@/components/patientToolkitComponents/yourPathSliderSection/YourPathSliderSection').then((module) => module.default));
const PatientMedicines = dynamic(() => import('@/components/patientToolkitComponents/medicines/Medicines').then((module) => module.default));
const PatientHealthConditions = dynamic(() => import('@/components/patientToolkitComponents/healthCondition/HealthCondition').then((module) => module.default));
const PatientManagingSideEffects = dynamic(() => import('@/components/patientToolkitComponents/autoInjector/AutoInjector').then((module) => module.default));
const PatientDoseCalculation = dynamic(() => import('@/components/patientToolkitComponents/doseCalculation/DoseCalculation').then((module) => module.default));
const PatientRotationGuide = dynamic(() => import('@/components/patientToolkitComponents/rotationGuide/RotationGuide').then((module) => module.default));
const PatientDietGuidance = dynamic(() => import('@/components/patientToolkitComponents/dietGuidance/DietGuidance').then((module) => module.default));
const PatientDayDietGuidance = dynamic(() => import('@/components/patientToolkitComponents/dayDietGuidance/DietGuidance').then((module) => module.default));
const PatientCTA = dynamic(() => import('@/components/patientToolkitComponents/cta/Cta').then((module) => module.default));
const VideoJourneySlider = dynamic(() => import('@/components/videoLibraryComponents/videoJourney/VideoJourney').then((module) => module.default));

//blog page components start
const BlogArticle = dynamic(() => import('../components/blogComponents/blogArticle/BlogArticle').then((module) => module.default));
const BlogReadArticle = dynamic(() => import('../components/blogComponents/blogReadArticle/BlogReadArticle').then((module) => module.default));
const BlogGuideBanner = dynamic(() => import('../components/blogComponents/banner/Banner').then((module) => module.default));
const BlogCta = dynamic(() => import('../components/blogComponents/cta/Cta').then((module) => module.default));

export const renderWidget = (type, item, index) => { 

    switch (type) {
        case 'web-call-by-reference-card-custom-v1':
            if (item?.card_type == "widget-1" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "home") {
                return (
                    <section>
                        <BannerHome widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-2" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "home") {
                return (
                    <section>
                        <Slides widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-3" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "home") {
                return (
                    <section>
                        <TirzeeHero widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-4" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "home") {
                return (
                    <section>
                        <AboutTirzee widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-5" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "home") {
                return (
                    <section>
                        <TirzeeHowItWorks widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-6" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "home") {
                return (
                    <section>
                        <Howitworks widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-7" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "home") {
                return (
                    <section>
                        <Diabetologist widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-8" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "home") {
                return (
                    <section>
                        <YourPathSliderSection widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-9" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "home") {
                return (
                    <section>
                        <ScientificEvidence widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-10" && item?.key_type == 'web-call-by-reference-card-custom-v1'  && item?.slug === "home") {
                return (
                    <section>
                        <BmiCalculator widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-1" && item?.key_type == 'web-call-by-reference-card-custom-v1'  && item?.slug === "mechanism-action") {
                return (
                    <section>
                        <BannerMechanism widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-2" && item?.key_type == 'web-call-by-reference-card-custom-v1'  && item?.slug === "mechanism-action") {
                return (
                    <section>
                        <SlidesMechanism widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-3" && item?.key_type == 'web-call-by-reference-card-custom-v1'  && item?.slug === "mechanism-action") {
                return (
                    <section>
                        <MechanismHero widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-4" && item?.key_type == 'web-call-by-reference-card-custom-v1'  && item?.slug === "mechanism-action") {
                return (
                    <section>
                        <ReceptorActivation widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-5" && item?.key_type == 'web-call-by-reference-card-custom-v1'  && item?.slug === "mechanism-action") {
                return (
                    <section>
                        <IntegratedEffects widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-6" && item?.key_type == 'web-call-by-reference-card-custom-v1'  && item?.slug === "mechanism-action") {
                return (
                    <section>
                        <MetabolicEffect widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-7" && item?.key_type == 'web-call-by-reference-card-custom-v1'  && item?.slug === "mechanism-action") {
                return (
                    <section>
                        <DrugDelivery widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-8" && item?.key_type == 'web-call-by-reference-card-custom-v1'  && item?.slug === "mechanism-action") {
                return (
                    <section>
                        <CtaMechanism widgetData={item} />
                    </section>
                )
            }
            // if (item?.card_type == "widget-12" && item?.key_type == 'web-call-by-reference-card-custom-v1') {
            //     return (
            //         <section>
            //             <CitationsHome widgetData={item} />
            //         </section>
            //     )
            // }
            

        if (item?.card_type == "widget-1" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "research-paper") {
            return (
                <section>
                    <Banner widgetData={item} />
                </section>
            )
            }
            if (item?.card_type == "widget-2" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "research-paper") {
                return (
                    <section>
                        <Slides widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-3" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "research-paper") {
                return (
                    <section>
                        <ResearchStudies widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-4" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "research-paper") {
                return (
                    <section>
                        <CTA widgetData={item} />
                    </section>
                )
            }

            if (item?.card_type == "widget-1" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "video-listing") {
                return (
                    <section>
                        <Banner widgetData={item} />
                    </section>
                )
            }

            if (item?.card_type == "widget-3" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "video-listing") {
                return (
                    <section>
                        <VideoSection widgetData={item} />
                    </section>
                )
            }

                if (item?.card_type == "widget-4" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "video-listing") {
                return (
                    <section>
                        <VideoJourneySlider widgetData={item} />
                    </section>
                )
            }

            if (item?.card_type == "widget-5" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "video-listing") {
                return (
                    <section>
                        <CTA widgetData={item} />
                    </section>
                )
            }

            if (item?.card_type == "widget-1" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "proven-result") {
                return (
                    <section>
                        <ProvenBanner widgetData={item} />
                    </section>
                )
            }

            if (item?.card_type == "widget-2" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "proven-result") {
                return (
                    <section>
                        <ProvenSlides widgetData={item} />
                    </section>
                )
            }

            if (item?.card_type == "widget-3" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "proven-result") {
                return (
                    <section>
                        <ProvenRapidRiseInDiabetes widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-4" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "proven-result") {
                return (
                    <section>
                        <ProvenObesityResults widgetData={item} />
                    </section>
                )
            }

            if (item?.card_type == "widget-5" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "proven-result") {
                return (
                    <section>
                        <ProvenFrameworkForObesity widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-6" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "proven-result") {
                return (
                    <section>
                        <ProvenEasoFramework widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-7" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "proven-result") {
                return (
                    <section>
                        <ProvenTreatmentAlgorithm widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-8" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "proven-result") {
                return (
                    <section>
                        <ProvenComplementoryActions widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-9" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "proven-result") {
                return (
                    <section>
                        <ProvenPatientProfile widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-10" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "proven-result") {
                return (
                    <section>
                        <ProvenDosageGuideline widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-11" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "proven-result") {
                return (
                    <section>
                        <ProvenAutoInjector widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-12" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "proven-result") {
                return (
                    <section>
                        <ProvenMedicines widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-13" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "proven-result") {
                return (
                    <section>
                        <ProvenCitations widgetData={item} />
                    </section>
                )
            }

            if (item?.card_type == "widget-1" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "patient-toolkit") {
                return (
                    <section>
                        <PatientBanner widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-2" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "patient-toolkit") {
                return (
                    <section>
                        <PatientSlider widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-3" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "patient-toolkit") {
                return (
                    <section>
                        <PatientKnowYourTirzee widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-4" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "patient-toolkit") {
                return (
                    <section>
                        <PatientToolkitHero widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-5" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "patient-toolkit") {
                return (
                    <section>
                        <PatientDoseCalculation widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-6" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "patient-toolkit") {
                return (
                    <section>
                        <YourPathSliderSection widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-7" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "patient-toolkit") {
                return (
                    <section>
                        <PatientMedicines widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-8" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "patient-toolkit") {
                return (
                    <section>
                        <PatientRotationGuide widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-9" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "patient-toolkit") {
                return (
                    <section>
                        <PatientHealthConditions widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-10" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "patient-toolkit") {
                return (
                    <section>
                        <PatientManagingSideEffects widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-11" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "patient-toolkit" ) {
                return (
                    <section>
                        <PatientDietGuidance widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-12" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "patient-toolkit" ) {
                return (
                    <section>
                        <PatientDayDietGuidance widgetData={item} />
                    </section>
                )
            }
            if (item?.card_type == "widget-13" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "patient-toolkit" ) {
                return (
                    <section>
                        <PatientCTA widgetData={item} />
                    </section>
                )
            }

             //blog page start
            if (
              item?.card_type == "widget-1" &&
              item?.key_type == "web-call-by-reference-card-custom-v1" &&
              item?.slug == "blogs"
            ) {
              return (
                <section key={index}>
                  <BlogGuideBanner widgetData={item} />
                </section>
              );
            }
            if (
              item?.card_type == "widget-2" &&
              item?.key_type == "web-call-by-reference-card-custom-v1" &&
              item?.slug == "blogs"
            ) {
              return (
                <section key={index}>
                  <BlogArticle widgetData={item} />
                </section>
              );
            }
            if (
              item?.card_type == "widget-3" &&
              item?.key_type == "web-call-by-reference-card-custom-v1" &&
              item?.slug == "blogs"
            ) {
              return (
                <section key={index}>
                  <BlogReadArticle widgetData={item} />
                </section>
              );
            }
            if (
              item?.card_type == "widget-4" &&
              item?.key_type == "web-call-by-reference-card-custom-v1" &&
              item?.slug == "blogs"
            ) {
              return (
                <section key={index}>
                  <BlogCta widgetData={item} />
                </section>
              );
            }


        case 'web-faq-v1':
            if (item?.card_type == null && item?.key_type == 'web-faq-v1') {
                return (
                    <section>
                        <Faqs widgetData={item} />
                    </section>
                )
            }
        
        //  if (item?.card_type == "widget-9" && item?.key_type == 'web-call-by-reference-card-custom-v1' && item?.slug === "mechanism-action") {
        //         return (
        //             <section>
        //                 <CitationsHome widgetData={item} />
        //             </section>
        //         )
        // }

        default:
            return null;
    }
};
