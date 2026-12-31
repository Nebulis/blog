import React, { useContext } from "react"
import {
  HowLong,
  HowMuch,
  Introduction,
  How,
  SectionContent,
  Visit,
  WhatTimeOfYear,
  WhereToStay,
  Baggage,
  Where,
  Bonus,
} from "../../../components/core/section"
import SEO from "../../../components/layout/seo"
import { Conclusion } from "../../../components/core/conclusion"
import { CambodiaBlogLayout, CambodiaHeadline, CambodiaTitle } from "../../../components/core/asia/cambodia/cambodia"
import { PageProps } from "gatsby"
import i18n from "i18next"
import translationFr from "../../../locales/fr/asia/cambodia/discover-cambodia.json"
import translationEn from "../../../locales/en/asia/cambodia/discover-cambodia.json"
import { useCustomTranslation } from "../../../i18n-hook"
import {
  ImageAsLandscape,
  ImageAsPortrait,
  GroupOfImages,
  ImageAsLandscapeOnTheLeft,
  ImageAsLandscapeOnTheRight,
  TwoImagesSameSizeOrToGroup,
  R2Image,
} from "../../../components/images/layout"
import { Quote } from "../../../components/core/quote"
import { Divider } from "../../../components/core/divider"
import { ArticleCardContainer, MapContainer } from "../../../components/layout/layout"
import { Comments } from "../../../components/core/comments"
import { getLink, isLinkPublished } from "../../../components/core/links/links.utils"
import { ApplicationContext } from "../../../components/application"
import { AngkorWatCard, KampongPhlukCard, TuolSlengCard } from "../../../components/core/asia/cambodia/cambodia.cards"
import { buildR2ImageUrl } from "../../../components/images/r2-image"

const namespace = "asia/cambodia/discover-cambodia"
const id = "discover-cambodia"
i18n.addResourceBundle("fr", namespace, translationFr)
i18n.addResourceBundle("en", namespace, translationEn)

const IndexPage: React.FunctionComponent<PageProps> = ({ location }) => {
  const { development } = useContext(ApplicationContext)
  const { t, i18n } = useCustomTranslation([namespace, "common"])
  const title = t(`common:country.cambodia.card.${id}`)
  const prepareCambodiaPublished = development || getLink("prepare-cambodia").published
  return (
    <>
      <SEO
        title={title}
        fullTitle={t("full-title")}
        socialNetworkDescription={t("social-network-description")}
        googleDescription={t("google-description")}
        namespace={namespace}
        r2ImageName="angkor-wat-temple-reflection-pond"
        location={location}
        noindex={!isLinkPublished(id)}
      />
      <CambodiaBlogLayout page={id} location={location}>
        <CambodiaTitle title={title} linkId={id} />
        <ImageAsLandscape>
          <R2Image namespace={namespace} name="angkor-wat-temple-reflection-pond" aspectRatio={3 / 2} loading="eager" />
        </ImageAsLandscape>
        <Quote>{t("quote")}</Quote>
        <Divider />
        <Introduction>{t("introduction")}</Introduction>
        <Divider />
        <WhatTimeOfYear title={t("what-time-of-year.title")}>
          <p>{t("what-time-of-year.part1")}</p>
          <p>{t("what-time-of-year.part2")}</p>
          <p>{t("what-time-of-year.part3")}</p>
          <p>{t("what-time-of-year.part4")}</p>
        </WhatTimeOfYear>
        <HowLong title={t("how-long.title")}>
          <p>{t("how-long.part1")}</p>
          <p>{t("how-long.part2")}</p>
          <p>{t("how-long.part3")}</p>
        </HowLong>
        <HowMuch title={t("how-much.title")}>
          <p>{t("how-much.part1")}</p>
          <p>{t("how-much.part2")}</p>
          <p>{t("how-much.part3")}</p>
          <p>{t("how-much.part4")}</p>
        </HowMuch>
        <How title={t("moving-around.title")}>
          <p>{t("moving-around.part1")}</p>
          <p>{t("moving-around.part2")}</p>
          <p>{t("moving-around.part3")}</p>
          <p>{t("moving-around.part4")}</p>
          <p>{t("moving-around.part5")}</p>
          <p>{t("moving-around.part6")}</p>
          <p>{t("moving-around.part7")}</p>
        </How>
        <WhereToStay title={t("where-to-stay.title")}>
          <p>{t("where-to-stay.part1")}</p>
          <p>{t("where-to-stay.part2")}</p>
        </WhereToStay>
        <Baggage title={t("what-to-bring.title")}>
          <p>{t("what-to-bring.part1")}</p>
          <p>{t("what-to-bring.part2")}</p>
          <p>{t("what-to-bring.part3")}</p>
          <p>{t("what-to-bring.part4")}</p>
          <ul>
            <li>{t("what-to-bring.part5")}</li>
            <li>{t("what-to-bring.part6")}</li>
            <li>{t("what-to-bring.part7")}</li>
            <li>{t("what-to-bring.part8")}</li>
            <li>{t("what-to-bring.part9")}</li>
            <li>{t("what-to-bring.part10")}</li>
            <li>{t("what-to-bring.part11")}</li>
          </ul>
          <p>{t("what-to-bring.part12")}</p>
          {prepareCambodiaPublished && <p>{t("what-to-bring.part13")}</p>}
        </Baggage>
        <Divider />
        <Where title={t("itinerary.title")}>
          <p>{t("itinerary.part1")}</p>
          <ImageAsPortrait>
            <R2Image namespace={namespace} name="siem-reap-elephant-statue-rider" aspectRatio={0.66} />
          </ImageAsPortrait>
          <p>{t("itinerary.part2")}</p>
          <p>{t("itinerary.part3")}</p>
          <p>{t("itinerary.part4")}</p>
          <p>{t("itinerary.part5")}</p>
          <SectionContent>
            <MapContainer>
              <img src={buildR2ImageUrl(namespace, "cambodia-itinerary")} alt="Discover Cambodia Map" />
            </MapContainer>
          </SectionContent>
        </Where>
        <Divider />
        <Visit>
          <CambodiaHeadline>{t("visit.title")}</CambodiaHeadline>
          <SectionContent>
            <p>{t("visit.part1")}</p>
            <p>{t("visit.part2")}</p>
            <ImageAsPortrait>
              <R2Image namespace={namespace} name="siem-reap-buddha-statue-marigolds" aspectRatio={3 / 4} />
            </ImageAsPortrait>
            <p>{t("visit.part3")}</p>
          </SectionContent>
          <section>
            <SectionContent>
              <p>{t("visit1.title")}</p>
              <p>{t("visit1.part1")}</p>
              <p>{t("visit1.part2")}</p>
              <GroupOfImages>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="siem-reap-pub-street-neon" aspectRatio={16 / 9} />
                </ImageAsLandscape>
                <ImageAsLandscapeOnTheLeft>
                  <R2Image namespace={namespace} name="siem-reap-pub-street-neon-2" aspectRatio={3 / 2} />
                </ImageAsLandscapeOnTheLeft>
                <ImageAsLandscapeOnTheRight>
                  <R2Image namespace={namespace} name="siem-reap-pub-street-nightlife" aspectRatio={3 / 2} />
                </ImageAsLandscapeOnTheRight>
                <ImageAsPortrait>
                  <R2Image namespace={namespace} name="siem-reap-night-market-souvenir-stalls" aspectRatio={3 / 4} />
                </ImageAsPortrait>
              </GroupOfImages>
              <p>{t("visit1.part3")}</p>
              <TwoImagesSameSizeOrToGroup>
                <R2Image namespace={namespace} name="siem-reap-street-food-wok-chef" aspectRatio={9 / 16} />
                <R2Image namespace={namespace} name="siem-reap-night-market-food-stall" aspectRatio={9 / 16} />
              </TwoImagesSameSizeOrToGroup>
              <p>{t("visit1.part4")}</p>
              <p>{t("visit1.part5")}</p>
              <ImageAsPortrait>
                <R2Image namespace={namespace} name="cambodia-khmer-red-curry-bowl" aspectRatio={0.77} />
              </ImageAsPortrait>
              <p>{t("visit1.part6")}</p>
              <ImageAsPortrait>
                <R2Image namespace={namespace} name="cambodian-beef-lok-lak-rice" aspectRatio={1.39} />
              </ImageAsPortrait>
              <p>{t("visit1.part7")}</p>
              <ImageAsPortrait>
                <R2Image namespace={namespace} name="cambodian-fish-amok-banana-leaf" aspectRatio={1.63} />
              </ImageAsPortrait>
              <p>{t("visit1.part8")}</p>
              <ImageAsLandscape>
                <R2Image namespace={namespace} name="siem-reap-fish-massage-tanks" aspectRatio={1.16} />
              </ImageAsLandscape>
              <p>{t("visit1.part9")}</p>
            </SectionContent>
          </section>
          <Divider />
          <section>
            <CambodiaHeadline>{t("visit2.title")}</CambodiaHeadline>
            <Divider />
            <SectionContent>
              <p>{t("visit2.part1")}</p>
              <p>{t("visit2.part2")}</p>
              <p>{t("visit2.part3")}</p>
              <p>{t("visit2.part4")}</p>
              <p>{t("visit2.part5")}</p>
              <p>{t("visit2.part6")}</p>
              <p>{t("visit2.part7")}</p>
              <p>{t("visit2.part8")}</p>
              <ArticleCardContainer>
                <AngkorWatCard card={{ showTags: false, showPublished: false, showMore: true }} />
              </ArticleCardContainer>
              <Divider />
              <p>{t("visit2.part9")}</p>
            </SectionContent>
          </section>
          <Divider />
          <section>
            <CambodiaHeadline>{t("visit3.title")}</CambodiaHeadline>
            <Divider />
            <SectionContent>
              <p>{t("visit3.part1")}</p>
              <p>{t("visit3.part2")}</p>
              <p>{t("visit3.part3")}</p>
              <p>{t("visit3.part4")}</p>
              <p>{t("visit3.part5")}</p>
              <p>{t("visit3.part6")}</p>
              <p>{t("visit3.part7")}</p>
              <p>{t("visit3.part8")}</p>
              <p>{t("visit3.part9")}</p>
              <p>{t("visit3.part10")}</p>
              <GroupOfImages>
                <TwoImagesSameSizeOrToGroup>
                  <R2Image namespace={namespace} name="tonle-sap-dirt-road-palms" aspectRatio={9 / 16} />
                  <R2Image namespace={namespace} name="tonle-sap-countryside-road-trees" aspectRatio={9 / 16} />
                </TwoImagesSameSizeOrToGroup>
                <ImageAsPortrait>
                  <R2Image namespace={namespace} name="tonle-sap-roadside-fruit-stand" aspectRatio={3 / 4} />
                </ImageAsPortrait>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="tonle-sap-ducks-dirt-road" aspectRatio={4 / 3} />
                </ImageAsLandscape>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="tonle-sap-flock-ducks-crossing" aspectRatio={4 / 3} />
                </ImageAsLandscape>
              </GroupOfImages>
              <p>{t("visit3.part11")}</p>
              <ArticleCardContainer>
                <KampongPhlukCard card={{ showTags: false, showPublished: false, showMore: true }} />
              </ArticleCardContainer>
              <p>{t("visit3.part12")}</p>
            </SectionContent>
          </section>
          <Divider />
          <section>
            <CambodiaHeadline>{t("visit4.title")}</CambodiaHeadline>
            <Divider />
            <SectionContent>
              <p>{t("visit4.part1")}</p>
              <p>{t("visit4.part2")}</p>
            </SectionContent>
            <Divider />
            <SectionContent>
              <p>{t("visit5.title")}</p>
              <p>{t("visit5.part1")}</p>
              <p>{t("visit5.part2")}</p>
              <p>{t("visit5.part3")}</p>
              <p>{t("visit5.part4")}</p>
              <p>{t("visit5.part5")}</p>
              <GroupOfImages>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="phnom-penh-palace-golden-spire" aspectRatio={4 / 3} />
                </ImageAsLandscape>
                <TwoImagesSameSizeOrToGroup>
                  <R2Image namespace={namespace} name="phnom-penh-royal-palace-throne-hall" aspectRatio={9 / 16} />
                  <R2Image namespace={namespace} name="phnom-penh-royal-palace-gardens" aspectRatio={9 / 16} />
                </TwoImagesSameSizeOrToGroup>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="phnom-penh-palace-gardens-driveway" aspectRatio={1.89} />
                </ImageAsLandscape>
                <TwoImagesSameSizeOrToGroup>
                  <R2Image namespace={namespace} name="phnom-penh-royal-palace-wall" aspectRatio={9 / 16} />
                  <R2Image namespace={namespace} name="phnom-penh-royal-palace-gate" aspectRatio={9 / 16} />
                </TwoImagesSameSizeOrToGroup>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="phnom-penh-palace-throne-hall" aspectRatio={4 / 3} />
                </ImageAsLandscape>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="phnom-penh-palace-statue-pavilion" aspectRatio={1.51} />
                </ImageAsLandscape>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="phnom-penh-palace-stupa-courtyard" aspectRatio={3 / 2} />
                </ImageAsLandscape>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="phnom-penh-palace-silver-pagoda" aspectRatio={3 / 2} />
                </ImageAsLandscape>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="phnom-penh-palace-mural-corridor" aspectRatio={3 / 2} />
                </ImageAsLandscape>
              </GroupOfImages>
            </SectionContent>
          </section>
          <Divider />
          <section>
            <SectionContent>
              <p>{t("visit6.title")}</p>
              <p>{t("visit6.part1")}</p>
              <p>{t("visit6.part2")}</p>
              <p>{t("visit6.part3")}</p>
              <p>{t("visit6.part4")}</p>
              <p>{t("visit6.part5")}</p>
              <GroupOfImages>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="phnom-penh-museum-khmer-building" aspectRatio={1.38} />
                </ImageAsLandscape>
                <TwoImagesSameSizeOrToGroup>
                  <R2Image namespace={namespace} name="phnom-penh-museum-apsara-carvings" aspectRatio={9 / 16} />
                  <R2Image namespace={namespace} name="phnom-penh-museum-guardian-statue" aspectRatio={9 / 16} />
                </TwoImagesSameSizeOrToGroup>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="phnom-penh-museum-courtyard-pond" aspectRatio={3 / 2} />
                </ImageAsLandscape>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="phnom-penh-museum-monkey-statue" aspectRatio={3 / 2} />
                </ImageAsLandscape>
              </GroupOfImages>
            </SectionContent>
          </section>
          <Divider />
          <section>
            <SectionContent>
              <p>{t("visit7.title")}</p>
              <p>{t("visit7.part1")}</p>
              <p>{t("visit7.part2")}</p>
              <p>{t("visit7.part3")}</p>
              <p>{t("visit7.part4")}</p>
              <p>{t("visit7.part5")}</p>
              <ArticleCardContainer>
                <TuolSlengCard card={{ showTags: false, showPublished: false, showMore: true }} />
              </ArticleCardContainer>
            </SectionContent>
          </section>
        </Visit>
        <Divider />
        <Bonus title={t("bonus.title")}>
          <p>{t("bonus.part1")}</p>
          <p>{t("bonus.part2")}</p>
          <p>{t("bonus.part3")}</p>
          <p>{t("bonus.part4")}</p>
          <ImageAsLandscape>
            <R2Image namespace={namespace} name="mondulkiri-bousra-waterfall-jungle-canopy" aspectRatio={7 / 4} />
          </ImageAsLandscape>
        </Bonus>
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
                    <img
                      src={buildR2ImageUrl(namespace, "pinterest-card-fr1")}
                      key="cardFr1"
                      alt="Carte Pinterest : Découverte du Cambodge"
                    />,
                    <img
                      src={buildR2ImageUrl(namespace, "pinterest-card-fr2")}
                      key="cardFr2"
                      alt="Carte Pinterest : Découverte du Cambodge"
                    />,
                  ]
                : [
                    <img
                      src={buildR2ImageUrl(namespace, "pinterest-card-en1")}
                      key="cardEn1"
                      alt="Pinterest Card: Discover Cambodia"
                    />,
                    <img
                      src={buildR2ImageUrl(namespace, "pinterest-card-en2")}
                      key="cardEn2"
                      alt="Pinterest Card: Discover Cambodia"
                    />,
                  ],
          }}
        />
      </CambodiaBlogLayout>
    </>
  )
}

export default IndexPage
