import { useEffect, useState } from "react";
import BigFeaturesSection from "./components/BigFeaturesSection";
import ContactSection from "./components/ContactSection";
import FeaturesSection from "./components/FeaturesSection";
import Footer from "./components/Footer";
import GallerySection from "./components/GallerySection";
import Header from "./components/Header";
import LightboxModal from "./components/LightboxModal";
import OverlayMenu from "./components/OverlayMenu";
import SectionTitle from "./components/SectionTitle";
import SpecialitySection from "./components/SpecialitySection";
import TestimonialsSection from "./components/TestimonialsSection";
import useScrollState from "./hooks/useScrollState";

const initialFormValues = {
  name: "",
  email: "",
  website: "",
  message: "",
};

export default function App() {
  const [siteData, setSiteData] = useState(null);
  const [overlayState, setOverlayState] = useState("closed");
  const [galleryStartIndex, setGalleryStartIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);
  const [formValues, setFormValues] = useState(initialFormValues);
  const { isTopBarFixed, showBackToTop, viewportWidth } = useScrollState();

  useEffect(() => {
    let isMounted = true;

    fetch("/data.json")
      .then((response) => response.json())
      .then((data) => {
        if (isMounted) {
          setSiteData(data);
        }
      })
      .catch((error) => {
        console.error("Failed to load site data.", error);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (overlayState !== "closing") {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setOverlayState("closed");
    }, 500);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [overlayState]);

  useEffect(() => {
    if (!siteData?.testimonials?.length) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveTestimonialIndex((currentIndex) => {
        return (currentIndex + 1) % siteData.testimonials.length;
      });
    }, 3000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [siteData]);

  const screenshots = siteData?.screenshots ?? [];
  const testimonials = siteData?.testimonials ?? [];
  const galleryVisibleCount =
    viewportWidth >= 1200
      ? 5
      : viewportWidth >= 992
        ? 4
        : viewportWidth >= 768
          ? 3
          : viewportWidth >= 576
            ? 2
            : 1;

  const visibleScreenshots = screenshots.length
    ? Array.from(
        { length: Math.min(galleryVisibleCount, screenshots.length) },
        (_, offset) => {
          const index = (galleryStartIndex + offset) % screenshots.length;

          return {
            ...screenshots[index],
            index,
          };
        },
      )
    : [];

  const activeTestimonial = testimonials[activeTestimonialIndex] ?? null;
  const activeLightboxImage =
    lightboxIndex === null ? null : screenshots[lightboxIndex] ?? null;

  const handleOpenOverlay = () => {
    setOverlayState("open");
  };

  const handleCloseOverlay = () => {
    setOverlayState((currentState) => {
      if (currentState === "closed") {
        return currentState;
      }

      return "closing";
    });
  };

  const handleGalleryStep = (direction) => {
    setGalleryStartIndex((currentIndex) => {
      if (!screenshots.length) {
        return currentIndex;
      }

      if (direction === "next") {
        return (currentIndex + 1) % screenshots.length;
      }

      return (currentIndex - 1 + screenshots.length) % screenshots.length;
    });
  };

  const handleLightboxStep = (direction) => {
    setLightboxIndex((currentIndex) => {
      if (currentIndex === null || !screenshots.length) {
        return currentIndex;
      }

      if (direction === "next") {
        return (currentIndex + 1) % screenshots.length;
      }

      return (currentIndex - 1 + screenshots.length) % screenshots.length;
    });
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
  };

  if (!siteData) {
    return <div className="app-loading">Loading LOQUI...</div>;
  }

  return (
    <>
      <Header
        brand={siteData.brand}
        hero={siteData.hero}
        isTopBarFixed={isTopBarFixed}
        showBackToTop={showBackToTop}
        onMenuOpen={handleOpenOverlay}
      />

      <div id="video" className="wrapper">
        <div className="container">
          <SectionTitle title={siteData.video.title} />
          <img
            src={siteData.video.image}
            alt={siteData.video.imageAlt}
            className="video img-responsive animation-box wow animated bounceInDown"
          />
          <p>{siteData.video.description}</p>
        </div>
      </div>

      <BigFeaturesSection data={siteData.bigFeatures} />
      <SpecialitySection data={siteData.speciality} />
      <FeaturesSection rows={siteData.featureRows} />
      <GallerySection
        title={siteData.gallery.title}
        screenshots={visibleScreenshots}
        onPrevious={() => handleGalleryStep("previous")}
        onNext={() => handleGalleryStep("next")}
        onOpenLightbox={setLightboxIndex}
      />
      <TestimonialsSection
        activeTestimonial={activeTestimonial}
        testimonials={testimonials}
        activeIndex={activeTestimonialIndex}
        onSelect={setActiveTestimonialIndex}
      />
      <ContactSection
        data={siteData.contact}
        formValues={formValues}
        onInputChange={handleInputChange}
        onSubmit={handleFormSubmit}
      />
      <Footer data={siteData.footer} />
      <OverlayMenu
        links={siteData.navigation}
        overlayState={overlayState}
        onClose={handleCloseOverlay}
      />
      <LightboxModal
        screenshot={activeLightboxImage}
        onClose={() => setLightboxIndex(null)}
        onPrevious={() => handleLightboxStep("previous")}
        onNext={() => handleLightboxStep("next")}
      />
    </>
  );
}
