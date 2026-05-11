"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="medium"
        background="circleGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Über uns",
          id: "about",
        },
        {
          name: "Leistungen",
          id: "features",
        },
        {
          name: "Preise",
          id: "pricing",
        },
        {
          name: "Kontakt",
          id: "contact",
        },
      ]}
      brandName="Monaco Sun Club"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      title="Dein neuer Wohlfühlort in München"
      description="Erlebe Sonne, Beauty und Wellness im Monaco Sun Club. Wir heißen dich herzlich willkommen mit einem neuen Konzept, Leidenschaft und professioneller Beratung."
      testimonials={[
        {
          name: "Leana Marjkovi",
          handle: "@customer",
          testimonial: "Alles top, war das erste Mal da und komme gerne wieder.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-using-sign-language-converse-with-someone-outdoors_23-2148681029.jpg",
        },
        {
          name: "Stefan Nickl",
          handle: "@customer",
          testimonial: "Absolut zufrieden! Das Personal ist freundlich und nimmt sich Zeit.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-stylish-woman-posing-fashionable-outfit_23-2149021814.jpg",
        },
        {
          name: "S W",
          handle: "@local-guide",
          testimonial: "Tolles Studio! Es wirkt sehr sauber und bietet eine gute Auswahl.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-relaxing-spa-salon_176420-7509.jpg",
        },
        {
          name: "Anna Meier",
          handle: "@customer",
          testimonial: "Sehr sauberes Studio mit toller Beratung. Ich empfehle es weiter!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-smile-bride-chair_23-2149860772.jpg",
        },
        {
          name: "Thomas K.",
          handle: "@customer",
          testimonial: "Gepflegtes Ambiente und nettes Personal. Top Angebote.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-having-fun-white-party-with-drinks-by-pool_23-2149485991.jpg",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/woman-face-massage-mirror-with-gua-sha_23-2149349077.jpg?_wi=1"
      imageAlt="luxurious tanning studio interior"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-preparing-shaving-her-body_23-2150162946.jpg",
          alt: "Young woman preparing for shaving her body",
        },
        {
          src: "http://img.b2bpic.net/free-photo/autumn-still-life-home-decor-cozy-house_169016-5792.jpg",
          alt: "Autumn still Life home decor in a cozy house.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/serene-cozy-workspace-with-natural-light-plants-neutral-colors_23-2151965514.jpg",
          alt: "Serene and cozy workspace with natural light, plants and neutral colors",
        },
        {
          src: "http://img.b2bpic.net/free-photo/artist-creating-alternative-bedroom-pop-music_23-2149736726.jpg",
          alt: "Artist creating alternative bedroom pop music",
        },
        {
          src: "http://img.b2bpic.net/free-photo/joyful-female-ceo-working-her-business-listening-podcast_482257-122685.jpg",
          alt: "Joyful female CEO working on her business and listening to podcast",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Moderne Solarien",
        },
        {
          type: "text",
          text: "Individuelle Beratung",
        },
        {
          type: "text",
          text: "Wellness Atmosphäre",
        },
        {
          type: "text",
          text: "Top Hygiene",
        },
        {
          type: "text",
          text: "München Zentrum",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Leidenschaft für dein Wohlbefinden"
      description="Ab dem 1. Mai erstrahlt unser Studio unter neuem Namen: Monaco Sun Club. Unser Ziel ist es, dir einen Ort zum Entspannen und Abschalten zu bieten. Genieße unsere persönliche Atmosphäre und professionelle Verwöhnmomente."
      metrics={[
        {
          value: "100%",
          title: "Kundenzufriedenheit",
        },
        {
          value: "77+",
          title: "Google-Bewertungen",
        },
        {
          value: "24/7",
          title: "Servicefokus",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/two-female-friends-relaxing-spa-holding-cocktails_1157-49807.jpg?_wi=1"
      imageAlt="professional tanning salon consultation"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "Moderne Solarien",
          author: "Technik",
          description: "Hochwertige Geräte für eine sanfte und gleichmäßige Bräune.",
          tags: [
            "Sonne",
            "Technik",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-hotel-room-comfort-elegance-relaxation-romance-generated-by-ai_188544-29044.jpg",
          imageAlt: "premium sunbed equipment tech",
        },
        {
          id: "2",
          title: "Professionelle Beratung",
          author: "Service",
          description: "Unser herzliches Team berät dich individuell zu deinem Hauttyp.",
          tags: [
            "Beratung",
            "Beauty",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-composition-spa-bath-concept_23-2148094187.jpg",
          imageAlt: "clean sanitized spa equipment",
        },
        {
          id: "3",
          title: "Wellness Ambiente",
          author: "Relax",
          description: "Ein Ort zum Abschalten vom Alltag und Verwöhnen lassen.",
          tags: [
            "Wellness",
            "Relax",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-cozy-home-interior-details-living-room_169016-3537.jpg",
          imageAlt: "wellness beauty salon wellness",
        },
      ]}
      title="Unsere Leistungen für dich"
      description="Wir bieten modernste Technik und ein Konzept, das Körper und Geist in Einklang bringt."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "1",
          title: "Einzelsession",
          price: "ab 10€",
          period: "Einmalig",
          features: [
            "Individuelle Beratung",
            "Moderne Geräte",
            "Handtuchservice",
          ],
          button: {
            text: "Jetzt buchen",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-spa_23-2148000417.jpg",
          imageAlt: "Still life of spa",
        },
        {
          id: "2",
          title: "Monatsabo",
          price: "ab 49€",
          period: "Monatlich",
          features: [
            "Unbegrenzt Sonne",
            "Vorzugsberatung",
            "Priority Access",
          ],
          button: {
            text: "Jetzt wählen",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/woman-face-massage-mirror-with-gua-sha_23-2149349077.jpg?_wi=2",
          imageAlt: "Still life of spa",
        },
        {
          id: "3",
          title: "Beauty Paket",
          price: "ab 79€",
          period: "Monatlich",
          features: [
            "Alle Leistungen",
            "Kosmetik-Bonus",
            "Exklusive Events",
          ],
          button: {
            text: "Jetzt starten",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/two-female-friends-relaxing-spa-holding-cocktails_1157-49807.jpg?_wi=2",
          imageAlt: "Still life of spa",
        },
      ]}
      title="Attraktive Angebote"
      description="Finde das passende Paket für deine Verwöhnmomente."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Leana Marjkovi",
          role: "Stammkunde",
          testimonial: "Alles top, war das erste Mal da und komme gerne wieder.",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-male-tourist-man-packing-suitcase-paying-tickets-with-credit-card-smartphone-app_1258-314346.jpg",
        },
        {
          id: "t2",
          name: "Stefan Nickl",
          role: "Stammkunde",
          testimonial: "Absolut zufrieden! Das Personal ist freundlich und nimmt sich Zeit.",
          imageSrc: "http://img.b2bpic.net/free-photo/sister-making-victory-sign-isolated-white-background_23-2147890588.jpg",
        },
        {
          id: "t3",
          name: "S W",
          role: "Local Guide",
          testimonial: "Tolles Studio! Es wirkt sehr sauber und bietet eine gute Auswahl.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-business-woman-gray-dress-sitting-table-cafe-talking-oncell-phone-while-taking-notes-notebook-table-laptop-cup-coffee-student-learning-online-freelancer-working-online_231208-10933.jpg",
        },
        {
          id: "t4",
          name: "Anna Meier",
          role: "Stammkunde",
          testimonial: "Sehr sauberes Studio mit toller Beratung. Ich empfehle es weiter!",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-woman-bikini-resting-outdoors-by-pool_1153-7744.jpg",
        },
        {
          id: "t5",
          name: "Thomas K.",
          role: "Stammkunde",
          testimonial: "Gepflegtes Ambiente und nettes Personal. Top Angebote.",
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-smiling-woman-is-trying-beautiful-necklace-posh-jewellery-shop_613910-20742.jpg",
        },
      ]}
      title="Was unsere Kunden sagen"
      description="Deine Treue bedeutet uns alles. Hier sind einige Stimmen aus unserer Community."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Unsere Qualität in Zahlen"
      tag="Transparenz"
      metrics={[
        {
          id: "m1",
          value: "77+",
          description: "Glückliche Bewertungen",
        },
        {
          id: "m2",
          value: "4.5",
          description: "Google Sterne Schnitt",
        },
        {
          id: "m3",
          value: "24/7",
          description: " Leidenschaft",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Brauche ich einen Termin?",
          content: "Du kannst gerne spontan vorbeikommen oder telefonisch einen Termin vereinbaren.",
        },
        {
          id: "f2",
          title: "Was muss ich mitbringen?",
          content: "Einfach gute Laune! Wir stellen dir alles Weitere zur Verfügung.",
        },
        {
          id: "f3",
          title: "Bietet ihr Beratungen an?",
          content: "Ja, unser Team nimmt sich bei jedem Besuch Zeit für eine professionelle Beratung.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/attractive-girl-white-earphones-looking-with-smile-her-african-friend-blue-shirt-black-young-man-listening-what-his-charming-university-mate-talking_197531-3877.jpg"
      imageAlt="professional tanning salon consultation"
      title="Häufige Fragen"
      description="Alles Wichtige für deinen Besuch im Monaco Sun Club."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Besuche uns"
      title="Kontakt aufnehmen"
      description="Milbertshofener Str. 65, 80807 München. Ruf uns an unter 089 35359500."
      imageSrc="http://img.b2bpic.net/free-photo/smiling-blonde-secretary-handed-documents-colleague-drinking-coffee_197531-4964.jpg"
      imageAlt="friendly salon receptionist desk"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Studio",
          items: [
            {
              label: "Über uns",
              href: "#about",
            },
            {
              label: "Preise",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Kontakt",
          items: [
            {
              label: "089 35359500",
              href: "tel:08935359500",
            },
            {
              label: "München",
              href: "#contact",
            },
          ],
        },
        {
          title: "Rechtliches",
          items: [
            {
              label: "Impressum",
              href: "#",
            },
            {
              label: "Datenschutz",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Monaco Sun Club"
      copyrightText="© 2025 Monaco Sun Club"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
