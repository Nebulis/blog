import React, { useContext } from "react"
import SEO from "../../../../components/layout/seo"
import {
  How,
  HowLong,
  HowMuch,
  Introduction,
  SectionContent,
  Visit,
  WhatTimeOfYear,
  When,
  Where,
  WhereToStay,
} from "../../../../components/core/section"
import {
  GroupOfImages,
  ImageAsLandscape,
  ImageAsLandscapeOnTheLeft,
  ImageAsLandscapeOnTheRight,
  ImageAsPortrait,
  R2Image,
  TwoImagesSameSizeOrToGroup,
} from "../../../../components/images/layout"
import { Conclusion } from "../../../../components/core/conclusion"
import { JapanBlogLayout, JapanHeadline, JapanTitle } from "../../../../components/core/asia/japan/japan"
import { PageProps } from "gatsby"
import { SharedCardJapanImages } from "../../../../components/images/asia/japan/shared-card-japan-images"
import i18n from "i18next"
import translationFr from "../../../../locales/fr/asia/japan/kyoto/daigoji.json"
import translationEn from "../../../../locales/en/asia/japan/kyoto/daigoji.json"
import HomeImgUrl from "../../../../images/asia/japan/kyoto/daigoji/daigoji-main.jpg"
import cardFr1 from "../../../../images/asia/japan/kyoto/daigoji/card-fr1.jpg"
import cardFr2 from "../../../../images/asia/japan/kyoto/daigoji/card-fr2.jpg"
import cardEn1 from "../../../../images/asia/japan/kyoto/daigoji/card-en1.jpg"
import cardEn2 from "../../../../images/asia/japan/kyoto/daigoji/card-en2.jpg"
import { useCustomTranslation } from "../../../../i18n-hook"
import { Quote } from "../../../../components/core/quote"
import { Divider } from "../../../../components/core/divider"
import { getLink } from "../../../../components/core/links/links.utils"
import { ApplicationContext } from "../../../../components/application"
import { Comments } from "../../../../components/core/comments"
import DaigojiMap from "../../../../images/asia/japan/kyoto/daigoji/daigoji-map.jpg"
import { BookingGygCardContainer, MapContainer } from "../../../../components/layout/layout"
import { BookingCard, BookingWarning } from "../../../../components/core/booking"
import daiwaRoynetHotel from "../../../../images/asia/japan/kyoto/daigoji/daiwa-roynet-hotel.jpg"
import keihanHotel from "../../../../images/asia/japan/kyoto/daigoji/keihan-hotel.jpg"
import miyakoHotel from "../../../../images/asia/japan/kyoto/daigoji/miyako-hotel.jpg"

const namespace = "asia/japan/kyoto/daigoji"
const id = "daigoji"
i18n.addResourceBundle("fr", namespace, translationFr)
i18n.addResourceBundle("en", namespace, translationEn)

const IndexPage: React.FunctionComponent<PageProps> = ({ location }) => {
  const { development } = useContext(ApplicationContext)
  const { t, i18n } = useCustomTranslation([namespace, "common"])
  const title = t(`common:country.japan.card.${id}`)
  const transportLinkPublished = development || getLink("transports-in-japan").published
  return (
    <>
      <SEO
        title={title}
        fullTitle={t("full-title")}
        socialNetworkDescription={t("social-network-description")}
        googleDescription={t("google-description")}
        image={HomeImgUrl}
        location={location}
      />
      <JapanBlogLayout page={id} location={location}>
        <JapanTitle title={title} linkId={id} />
        <ImageAsLandscape>
          <SharedCardJapanImages image="daigoji" />
        </ImageAsLandscape>
        <Quote>{t("quote")}</Quote>
        <Divider />
        <Introduction>{t("introduction")}</Introduction>
        <Divider />
        <Where title={t("where.title")}>
          <p>{t("where.part1")}</p>
        </Where>
        <When title={t("when.title")}>
          <p>{t("when.part1")}</p>
        </When>
        <How title={t("how.title")}>
          <p>{t("how.part1")}</p>
          <ul>
            <li>{t("how.part2")}</li>
            <li>{t("how.part3")}</li>
            <li>{t("how.part4")}</li>
          </ul>
          {transportLinkPublished && <p>{t("how.part5")}</p>}
          <p>{t("how.part6")}</p>
        </How>
        <HowLong title={t("how-long.title")}>
          <p>{t("how-long.part1")}</p>
        </HowLong>{" "}
        <WhatTimeOfYear title={t("what-time-of-year.title")}>
          <p>{t("what-time-of-year.part1")}</p>
        </WhatTimeOfYear>
        <HowMuch title={t("how-much.title")}>
          <p>{t("how-much.part1")}</p>
        </HowMuch>
        <WhereToStay title={t("where-to-stay.title")}>
          <p>{t("where-to-stay.part1")}</p>
          <p>{t("where-to-stay.part2")}</p>
          <BookingGygCardContainer>
            <BookingCard
              hotel="jp/keihan-kyoto-hachijoguchi"
              title="Hotel Keihan Kyoto Hachijoguchi"
              image={keihanHotel}
              note="8,6"
              price={90}
              people={2}
              kind="hotel"
            />
            <BookingCard
              hotel="jp/new-miyako"
              title="Miyako Hotel Kyoto Hachijo"
              image={miyakoHotel}
              note="8,4"
              price={120}
              people={2}
              kind="hotel"
            />
            <BookingCard
              hotel="jp/daiwa-roynet-hotel-kyoto-ekimae"
              title="Daiwa Roynet Hotel Kyoto Ekimae"
              image={daiwaRoynetHotel}
              note="8,7"
              price={170}
              people={2}
              kind="hotel"
            />
          </BookingGygCardContainer>
          <BookingWarning>{t("where-to-stay.part3")}</BookingWarning>
          <p>{t("where-to-stay.part4")}</p>
        </WhereToStay>
        <Visit title={t("visit.title")}>
          <section>
            <SectionContent>
              <p>{t("visit.part1")}</p>
              <p>{t("visit.part2")}</p>
              <ul>
                <li>{t("visit.part3")}</li>
                <li>{t("visit.part4")}</li>
                <li>{t("visit.part5")}</li>
              </ul>
              <MapContainer className="mb2">
                <img src={DaigojiMap} alt="Daigoji Map" />
              </MapContainer>
              <p>{t("visit.part6")}</p>
            </SectionContent>
          </section>
          <Divider />
          <section>
            <JapanHeadline>{t("visit1.title")}</JapanHeadline>
            <Divider />
            <SectionContent>
              <p>{t("visit1.part1")}</p>
              <GroupOfImages>
                <ImageAsPortrait>
                  <R2Image namespace={namespace} name="daigo-ji-cherry-blossoms" aspectRatio={3 / 4} />
                </ImageAsPortrait>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="daigo-ji-sambo-in-pathway-cherry-blossoms" aspectRatio={4 / 3} />
                </ImageAsLandscape>
              </GroupOfImages>
              <p>{t("visit1.part2")}</p>
              <p>{t("visit1.part3")}</p>
              <p>{t("visit1.part4")}</p>
              <p>{t("visit1.part5")}</p>
              <p>{t("visit1.part6")}</p>
              <ImageAsLandscape>
                <R2Image namespace={namespace} name="daigo-ji-sambo-in-historic-hall" aspectRatio={4 / 3} />
              </ImageAsLandscape>
              <p>{t("visit1.part7")}</p>
              <p>{t("visit1.part8")}</p>
              <GroupOfImages>
                <TwoImagesSameSizeOrToGroup>
                  <R2Image namespace={namespace} name="daigo-ji-zen-garden" aspectRatio={0.76} />
                  <R2Image namespace={namespace} name="daigoji-zen-garden-courtyard" aspectRatio={0.72} />
                </TwoImagesSameSizeOrToGroup>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="daigo-ji-sambo-in-zen-garden" aspectRatio={1.38} />
                </ImageAsLandscape>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="daigo-ji-sambo-in-landscape-pond" aspectRatio={1.41} />
                </ImageAsLandscape>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="daigo-ji-sambo-in-ornate-gate" aspectRatio={1.36} />
                </ImageAsLandscape>
              </GroupOfImages>
              <p>{t("visit1.part9")}</p>
              <GroupOfImages>
                <TwoImagesSameSizeOrToGroup>
                  <R2Image namespace={namespace} name="daigo-ji-monk-walkway" aspectRatio={3 / 4} />
                  <R2Image namespace={namespace} name="daigo-ji-weeping-cherry" aspectRatio={0.8} />
                </TwoImagesSameSizeOrToGroup>
                <ImageAsPortrait>
                  <R2Image namespace={namespace} name="daigo-ji-cherry-canopy" aspectRatio={3 / 4} />
                </ImageAsPortrait>
                <TwoImagesSameSizeOrToGroup orientation={"landscape"}>
                  <R2Image namespace={namespace} name="daigo-ji-cherry-tree-blossoms" aspectRatio={4 / 3} />
                  <R2Image namespace={namespace} name="daigo-ji-weeping-cherry-branches" aspectRatio={3 / 2} />
                </TwoImagesSameSizeOrToGroup>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="daigo-ji-sakura-tree-sky" aspectRatio={3 / 2} />
                </ImageAsLandscape>
                <ImageAsPortrait>
                  <R2Image namespace={namespace} name="daigo-ji-cherry-blossom-buds" aspectRatio={3 / 4} />
                </ImageAsPortrait>
              </GroupOfImages>
              <p>{t("visit1.part10")}</p>
              <p>{t("visit1.part11")}</p>
              <ImageAsLandscape>
                <R2Image namespace={namespace} name="daigo-ji-sambo-in-gate" aspectRatio={1.38} />
              </ImageAsLandscape>
              <p>{t("visit1.part12")}</p>
              <p>{t("visit1.part13")}</p>
              <p>{t("visit1.part14")}</p>
              <GroupOfImages>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="daigo-ji-temple-gate-blossoms" aspectRatio={4 / 3} />
                </ImageAsLandscape>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="daigo-ji-gate-cherry-flowers" aspectRatio={1.44} />
                </ImageAsLandscape>
              </GroupOfImages>
            </SectionContent>
          </section>
          <Divider />
          <section>
            <JapanHeadline>{t("visit2.title")}</JapanHeadline>
            <Divider />
            <SectionContent>
              <p>{t("visit2.part1")}</p>
              <p>{t("visit2.part2")}</p>
              <GroupOfImages>
                <TwoImagesSameSizeOrToGroup>
                  <R2Image namespace={namespace} name="daigo-ji-pagoda-architecture" aspectRatio={3 / 4} />
                  <R2Image namespace={namespace} name="daigo-ji-pagoda-blossoms" aspectRatio={3 / 4} />
                </TwoImagesSameSizeOrToGroup>
                <ImageAsPortrait>
                  <R2Image namespace={namespace} name="daigo-ji-pagoda-brackets" aspectRatio={3 / 4} />
                </ImageAsPortrait>
              </GroupOfImages>
              <p>{t("visit2.part3")}</p>
              <p>{t("visit2.part4")}</p>
              <GroupOfImages>
                <ImageAsPortrait>
                  <R2Image namespace={namespace} name="daigo-ji-hall-blossoms" aspectRatio={1.06} />
                </ImageAsPortrait>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="daigo-ji-shimo-daiho-monks-hall" aspectRatio={3 / 2} />
                </ImageAsLandscape>
                <ImageAsPortrait>
                  <R2Image namespace={namespace} name="daigo-ji-shimo-daiho-monk-walkway" aspectRatio={3 / 2} />
                </ImageAsPortrait>
              </GroupOfImages>
              <p>{t("visit2.part5")}</p>
              <p>{t("visit2.part6")}</p>
              <p>{t("visit2.part7")}</p>
              <GroupOfImages>
                <ImageAsLandscapeOnTheLeft>
                  <R2Image namespace={namespace} name="daigo-ji-bentendo-hall-pond" aspectRatio={1.38} />
                </ImageAsLandscapeOnTheLeft>
                <ImageAsLandscapeOnTheRight>
                  <R2Image namespace={namespace} name="daigo-ji-temple-pond-cherry" aspectRatio={1.35} />
                </ImageAsLandscapeOnTheRight>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="daigo-ji-bentendo-pagoda-blossoms" aspectRatio={1.48} />
                </ImageAsLandscape>
                <TwoImagesSameSizeOrToGroup>
                  <R2Image namespace={namespace} name="daigo-ji-bentendo-hall-pond-2" aspectRatio={3 / 4} />
                  <R2Image namespace={namespace} name="daigo-ji-bentendo-cherry-blossoms" aspectRatio={0.77} />
                </TwoImagesSameSizeOrToGroup>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="daigo-ji-pond-koi-fish" aspectRatio={4 / 3} />
                </ImageAsLandscape>
              </GroupOfImages>
            </SectionContent>
          </section>
          <Divider />
          <section>
            <JapanHeadline>{t("visit3.title")}</JapanHeadline>
            <Divider />
            <SectionContent>
              <p>{t("visit3.part1")}</p>
              <p>{t("visit3.part2")}</p>
              <p>{t("visit3.part3")}</p>
              <p>{t("visit3.part4")}</p>
              <GroupOfImages>
                <ImageAsPortrait>
                  <R2Image namespace={namespace} name="daigo-ji-kami-daigo-mossy-stream" aspectRatio={0.77} />
                </ImageAsPortrait>
                <TwoImagesSameSizeOrToGroup>
                  <R2Image namespace={namespace} name="daigo-ji-temple-roof" aspectRatio={0.71} />
                  <R2Image namespace={namespace} name="daigo-ji-stone-bridge" aspectRatio={0.77} />
                </TwoImagesSameSizeOrToGroup>
                <TwoImagesSameSizeOrToGroup>
                  <R2Image namespace={namespace} name="daigo-ji-forest-waterfall" aspectRatio={3 / 4} />
                  <R2Image namespace={namespace} name="daigoji-stream-rocks-moss" aspectRatio={0.79} />
                </TwoImagesSameSizeOrToGroup>
              </GroupOfImages>
            </SectionContent>
          </section>
        </Visit>
        <Divider />
        <Conclusion>
          <p>{t("conclusion")}</p>
          <ul>
            <li>{t("question1")}</li>
            <li>{t("question2")}</li>
          </ul>
          <p>{t("love")}</p>
        </Conclusion>
        <Divider />
        <Comments
          collectionName={namespace}
          location={location}
          facebookQuote={`${t("facebook.part1")}\n${t("facebook.part2")}`}
          pinterest={{
            description: t("pinterest"),
            nodes:
              i18n.languageCode === "fr"
                ? [
                    <img src={cardFr1} key="cardFr1" alt="Carte Pinterest : Les temples d'Angkor" />,
                    <img src={cardFr2} key="cardFr2" alt="Carte Pinterest : Angkor Wat au lever du soleil" />,
                  ]
                : [
                    <img src={cardEn1} key="cardEn1" alt="Pinterest Card: Angkor Temples" />,
                    <img src={cardEn2} key="cardEn2" alt="Pinterest Card: Angkor Wat Sunrise" />,
                  ],
          }}
        />
      </JapanBlogLayout>
    </>
  )
}

export default IndexPage
