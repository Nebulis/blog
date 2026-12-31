import React from "react"
import { PageProps } from "gatsby"
import i18n from "i18next"
import SEO from "../../../../components/layout/seo"
import { useCustomTranslation } from "../../../../i18n-hook"
import { Comments } from "../../../../components/core/comments"
import translationFr from "../../../../locales/fr/asia/vietnam/southern-vietnam/can-tho.json"
import translationEn from "../../../../locales/en/asia/vietnam/southern-vietnam/can-tho.json"
import { VietnamBlogLayout, VietnamHeadline } from "../../../../components/core/asia/vietnam/vietnam"
import {
  How,
  HowLong,
  HowMuch,
  Introduction,
  SectionContent,
  Visit,
  WhatTimeOfYear,
  WhereToStay,
} from "../../../../components/core/section"
import { Conclusion } from "../../../../components/core/conclusion"
import { Divider } from "../../../../components/core/divider"
import {
  GroupOfImages,
  ImageAsLandscape,
  ImageAsPortrait,
  R2Image,
  TwoImagesLeftBigger,
  TwoImagesSameSize,
  TwoImagesSameSizeOrToGroup,
} from "../../../../components/images/layout"
import { vietnamPrimaryColorDarker } from "../../../../components/core/asia/vietnam/vietnam.colors"
import styled from "@emotion/styled"
import { Title } from "../../../../components/core/title"
import { Quote } from "../../../../components/core/quote"
import { css } from "@emotion/react"
import { BookingGygCardContainer } from "../../../../components/layout/layout"
import { BookingCard, BookingWarning } from "../../../../components/core/booking"
import queenieHouse from "../../../../images/asia/vietnam/southern-vietnam/can-tho/queenie-house.jpg"
import greenVillageMekong from "../../../../images/asia/vietnam/southern-vietnam/can-tho/green-village-mekong.jpg"
import { buildR2ImageUrl } from "../../../../components/images/r2-image"

const namespace = "asia/vietnam/southern-vietnam/can-tho"
const id = "can-tho"
i18n.addResourceBundle("fr", namespace, translationFr)
i18n.addResourceBundle("en", namespace, translationEn)

const InsideQuote = styled.p`
  color: ${vietnamPrimaryColorDarker};
`

const IndexPage: React.FunctionComponent<PageProps> = ({ location }) => {
  const { t, i18n } = useCustomTranslation([namespace, "common"])
  const title = t(`common:country.vietnam.card.${id}`)
  return (
    <>
      <SEO
        title={title}
        fullTitle={t("full-title")}
        socialNetworkDescription={t("social-network-description")}
        googleDescription={t("google-description")}
        namespace={namespace}
        r2ImageName="cairang-floating-market-pineapple-boat"
        location={location}
      />
      <VietnamBlogLayout page={id} location={location}>
        <Title title={title} linkId={id} />
        <ImageAsLandscape>
          <R2Image
            namespace={namespace}
            name="cairang-floating-market-pineapple-boat"
            aspectRatio={3 / 2}
            loading="eager"
          />
        </ImageAsLandscape>
        <Quote>{t("quote")}</Quote>
        <Divider />
        <Introduction>{t("introduction")}</Introduction>
        <Divider />
        <How>
          <p>{t("how.part1")}</p>
          <p>{t("how.part2")}</p>
          <p>{t("how.part3")}</p>
          <p>{t("how.part4")}</p>
          <p>{t("how.part5")}</p>
          <p>{t("how.part6")}</p>
          <p>{t("how.part7")}</p>
        </How>
        <HowLong>
          <p>{t("how-long.part1")}</p>
          <p>{t("how-long.part2")}</p>
        </HowLong>
        <WhatTimeOfYear>
          <p>{t("what-time-of-year.part1")}</p>
          <p>{t("what-time-of-year.part2")}</p>
          <p>{t("what-time-of-year.part3")}</p>
          <p>{t("what-time-of-year.part4")}</p>
        </WhatTimeOfYear>
        <HowMuch>
          <p>{t("how-much.part1")}</p>
          <p>{t("how-much.part2")}</p>
          <p>{t("how-much.part3")}</p>
          <p>{t("how-much.part4")}</p>
          <p>{t("how-much.part5")}</p>
          <p
            css={css`
              margin-bottom: 1.45rem;
            `}
          >
            {t("how-much.part6")}
          </p>
        </HowMuch>
        <WhereToStay title={t("where-to-stay.title")}>
          <p>{t("where-to-stay.part1")}</p>
          <BookingGygCardContainer>
            <BookingCard
              hotel="vn/queenie-house"
              title="Queenie House"
              image={queenieHouse}
              note="9,6"
              price={18}
              people={2}
              kind="standard"
            />
            <BookingCard
              hotel="vn/green-village-mekong"
              title="Green Village Mekong"
              image={greenVillageMekong}
              note="9,4"
              price={31}
              people={2}
              kind="standard"
            />
          </BookingGygCardContainer>
          <BookingWarning />
          <p>{t("where-to-stay.part2")}</p>
          <p>{t("where-to-stay.part3")}</p>
        </WhereToStay>
        <Visit>
          <SectionContent>
            <p>{t("visit.part1")}</p>
          </SectionContent>
          <Divider />
          <section>
            <VietnamHeadline>{t("visit1.title")}</VietnamHeadline>
            <Divider />
            <SectionContent>
              <p>{t("visit1.part1")}</p>
              <p>{t("visit1.part2")}</p>
              <p>{t("visit1.part3")}</p>
              <p>{t("visit1.part4")}</p>
              <p>{t("visit1.part5")}</p>
              <GroupOfImages>
                <ImageAsPortrait>
                  <R2Image namespace={namespace} name="can-tho-homestay-bamboo-bedroom" aspectRatio={3 / 4} />
                </ImageAsPortrait>
                <TwoImagesSameSizeOrToGroup>
                  <R2Image namespace={namespace} name="can-tho-resort-pond-palms" aspectRatio={3 / 4} />
                  <R2Image namespace={namespace} name="can-tho-canal-thatched-huts" aspectRatio={3 / 4} />
                </TwoImagesSameSizeOrToGroup>
              </GroupOfImages>
            </SectionContent>
          </section>
          <Divider />
          <section>
            <VietnamHeadline>{t("visit2.title")}</VietnamHeadline>
            <Divider />
            <SectionContent>
              <p>{t("visit2.part1")}</p>
              <p>{t("visit2.part2")}</p>
              <ul>
                <li>{t("visit2.part3")}</li>
                <li>{t("visit2.part4")}</li>
              </ul>
              <p>{t("visit2.part5")}</p>
              <p>{t("visit2.part6")}</p>
              <TwoImagesSameSizeOrToGroup orientation="landscape">
                <R2Image namespace={namespace} name="mekong-delta-canal-wooden-boat" aspectRatio={3 / 2} />
                <R2Image namespace={namespace} name="mekong-riverbank-thatched-stilt-house" aspectRatio={3 / 2} />
              </TwoImagesSameSizeOrToGroup>
            </SectionContent>
            <SectionContent>
              <p>{t("visit2.part7")}</p>
              <p>{t("visit2.part8")}</p>
              <p>{t("visit2.part9")}</p>
              <p>{t("visit2.part10")}</p>
              {/* adding mb2 manually cause it's not working automatically: should use child.type?.__emotion_base === "p" but it's not typed*/}
              <InsideQuote className="tc b mb2">{t("visit2.part11")}</InsideQuote>
              <ImageAsPortrait orientation="landscape">
                <R2Image namespace={namespace} name="cantho-riverside-village-woman-steps" aspectRatio={3 / 2} />
              </ImageAsPortrait>
              <p>{t("visit2.part12")}</p>
              <p>{t("visit2.part13")}</p>
              <p>{t("visit2.part14")}</p>
              <p>{t("visit2.part15")}</p>
              <p>{t("visit2.part16")}</p>
              <p>{t("visit2.part17")}</p>
              <GroupOfImages>
                <TwoImagesSameSizeOrToGroup orientation="landscape">
                  <R2Image namespace={namespace} name="cairang-floating-market-vendor-exchange" aspectRatio={3 / 2} />
                  <R2Image namespace={namespace} name="cairang-floating-market-wooden-sampan" aspectRatio={3 / 2} />
                </TwoImagesSameSizeOrToGroup>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="mekong-delta-coconuts-wooden-boat" aspectRatio={3 / 2} />
                </ImageAsLandscape>
                <TwoImagesSameSizeOrToGroup orientation="landscape">
                  <R2Image namespace={namespace} name="cairang-market-wooden-trading-vessels" aspectRatio={3 / 2} />
                  <R2Image namespace={namespace} name="cai-rang-market-shallot-boat" aspectRatio={3 / 2} />
                </TwoImagesSameSizeOrToGroup>
                <ImageAsPortrait orientation="landscape">
                  <R2Image namespace={namespace} name="cai-rang-market-pineapple-boat" aspectRatio={3 / 2} />
                </ImageAsPortrait>
              </GroupOfImages>
              <p>{t("visit2.part18")}</p>
              <p>{t("visit2.part19")}</p>
              <GroupOfImages>
                <ImageAsLandscape>
                  <R2Image namespace={namespace} name="cairang-market-produce-boat-mast" aspectRatio={3 / 2} />
                </ImageAsLandscape>
                <TwoImagesSameSizeOrToGroup>
                  <R2Image namespace={namespace} name="cai-rang-market-boats-produce" aspectRatio={0.7} />
                  <R2Image namespace={namespace} name="cai-rang-market-sample-pole" aspectRatio={0.7} />
                </TwoImagesSameSizeOrToGroup>
              </GroupOfImages>
              <p>{t("visit2.part20")}</p>
              <p>{t("visit2.part21")}</p>
              <TwoImagesLeftBigger>
                <R2Image
                  namespace={namespace}
                  name="cairang-market-bread-vendor-boat"
                  aspectRatio={3 / 2}
                  orientation="landscape"
                />
                <R2Image namespace={namespace} name="cai-rang-market-noodle-vendor" aspectRatio={3 / 4} />
              </TwoImagesLeftBigger>
            </SectionContent>
          </section>
          <Divider />
          <section>
            <VietnamHeadline>{t("visit3.title")}</VietnamHeadline>
            <Divider />
            <SectionContent>
              <p>{t("visit3.part1")}</p>
              <p>{t("visit3.part2")}</p>
              <p>{t("visit3.part3")}</p>
              <GroupOfImages>
                <TwoImagesSameSizeOrToGroup>
                  <R2Image namespace={namespace} name="can-tho-market-vendors-conical-hats" aspectRatio={2 / 3} />
                  <R2Image namespace={namespace} name="can-tho-market-vendor-seafood-baskets" aspectRatio={2 / 3} />
                </TwoImagesSameSizeOrToGroup>
                <TwoImagesSameSizeOrToGroup>
                  <R2Image namespace={namespace} name="can-tho-market-vegetable-stall" aspectRatio={3 / 4} />
                  <R2Image namespace={namespace} name="can-tho-market-fresh-vegetable-bowls" aspectRatio={3 / 4} />
                </TwoImagesSameSizeOrToGroup>
                <ImageAsPortrait orientation="landscape">
                  <R2Image
                    namespace={namespace}
                    name="can-tho-market-wax-apples"
                    aspectRatio={1.06}
                    orientation="landscape"
                  />
                </ImageAsPortrait>
                <TwoImagesSameSizeOrToGroup>
                  <R2Image namespace={namespace} name="can-tho-street-vendor-mushroom-baskets" aspectRatio={3 / 4} />
                  <R2Image namespace={namespace} name="can-tho-vendor-carrying-bamboo-yoke" aspectRatio={3 / 4} />
                </TwoImagesSameSizeOrToGroup>
              </GroupOfImages>
            </SectionContent>
          </section>
          <Divider />
          <section>
            <VietnamHeadline>{t("visit4.title")}</VietnamHeadline>
            <Divider />
            <SectionContent>
              <p>{t("visit4.part1")}</p>
              <p>{t("visit4.part2")}</p>
              <p>{t("visit4.part3")}</p>
              <p>{t("visit4.part4")}</p>
              <p>{t("visit4.part5")}</p>
              <p>{t("visit4.part6")}</p>
              <GroupOfImages>
                <TwoImagesSameSizeOrToGroup>
                  <R2Image namespace={namespace} name="can-tho-rice-paper-factory-artisan" aspectRatio={3 / 4} />
                  <R2Image namespace={namespace} name="can-tho-rice-paper-drying-rack" aspectRatio={3 / 4} />
                </TwoImagesSameSizeOrToGroup>
                <ImageAsPortrait>
                  <R2Image namespace={namespace} name="can-tho-factory-bamboo-racks" aspectRatio={3 / 4} />
                </ImageAsPortrait>
                <TwoImagesSameSize>
                  <R2Image namespace={namespace} name="can-tho-rice-paper-drying" aspectRatio={3 / 4} />
                  <R2Image namespace={namespace} name="can-tho-rice-paper-drying-2" aspectRatio={3 / 4} />
                </TwoImagesSameSize>
              </GroupOfImages>
              <p>{t("visit4.part7")}</p>
              <p>{t("visit4.part8")}</p>
              <TwoImagesSameSize>
                <R2Image namespace={namespace} name="can-tho-rice-noodle-machine" aspectRatio={3 / 4} />
                <R2Image namespace={namespace} name="can-tho-noodle-factory-tray" aspectRatio={3 / 4} />
              </TwoImagesSameSize>
            </SectionContent>
            <p>{t("visit4.part9")}</p>
          </section>
          <Divider />
          <section>
            <VietnamHeadline>{t("visit5.title")}</VietnamHeadline>
            <Divider />
            <SectionContent>
              <p>{t("visit5.part1")}</p>
              <p>{t("visit5.part2")}</p>
              <p>{t("visit5.part3")}</p>
              <TwoImagesSameSizeOrToGroup>
                <R2Image namespace={namespace} name="can-tho-garden-papaya-tree" aspectRatio={3 / 4} />
                <R2Image namespace={namespace} name="can-tho-orchard-concrete-pathway" aspectRatio={3 / 4} />
              </TwoImagesSameSizeOrToGroup>
            </SectionContent>
          </section>
          <Divider />
          <section>
            <VietnamHeadline>{t("visit6.title") || " lol"}</VietnamHeadline>
            <Divider />
            <SectionContent>
              <p className="b tc">{t("visit6.part1")}</p>
              <p className="mb4">{t("visit6.part2")}</p>
              <p className="b tc">{t("visit6.part3")}</p>
              <p className="mb4">{t("visit6.part4")}</p>
              <p className="b tc">{t("visit6.part5")}</p>
              <p className="mb4">{t("visit6.part6")}</p>
              <ImageAsPortrait>
                <R2Image namespace={namespace} name="can-tho-market-carved-fresh-pineapple" aspectRatio={0.95} />
              </ImageAsPortrait>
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
                    <img
                      src={buildR2ImageUrl(namespace, "pinterest-card-fr1")}
                      key="cardFr1"
                      alt="Carte Pinterest : Marché Flottant de Can Tho"
                    />,
                    <img
                      src={buildR2ImageUrl(namespace, "pinterest-card-fr2")}
                      key="cardFr2"
                      alt="Carte Pinterest : Marché Flottant de Can Tho"
                    />,
                  ]
                : [
                    <img
                      src={buildR2ImageUrl(namespace, "pinterest-card-en1")}
                      key="cardEn1"
                      alt="Pinterest Card: Can Tho Floating Market"
                    />,
                    <img
                      src={buildR2ImageUrl(namespace, "pinterest-card-en2")}
                      key="cardEn2"
                      alt="Pinterest Card: Can Tho Floating Market"
                    />,
                  ],
          }}
        />
      </VietnamBlogLayout>
    </>
  )
}

export default IndexPage
