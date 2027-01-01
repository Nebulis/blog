import React, { FunctionComponent } from "react"
import { Card } from "../../../card"
import { vietnamPrimaryColorDarker } from "./vietnam.colors"
import styled from "@emotion/styled"
import { ExtraCardProps } from "../../../../types/shared"
import { useCustomTranslation } from "../../../../i18n-hook"
import commonFr from "../../../../locales/fr/common.json"
import commonEn from "../../../../locales/en/common.json"
import { SharedCardVietnamImages } from "../../../images/asia/vietnam/shared-card-vietnam-images"
import { R2Image } from "../../../images/layout"

export const VietnamCard = styled(Card)`
  .tags a {
    color: ${vietnamPrimaryColorDarker};
  }
  .tags a:hover {
    border-bottom: 1px solid ${vietnamPrimaryColorDarker};
  }
  .show-more {
    color: ${vietnamPrimaryColorDarker};
  }
`

export const CuChiTunnelsCard: FunctionComponent<ExtraCardProps> = ({ aspectRatio, card = {} }) => {
  const { i18n } = useCustomTranslation()
  const common = i18n.languageCode === "fr" ? commonFr : commonEn
  return (
    <VietnamCard title={common.country.vietnam.card["cu-chi-tunnels"]} to="cu-chi-tunnels" {...card}>
      <R2Image
        namespace="asia/vietnam/southern-vietnam/cu-chi-tunnels"
        name="cuchi-tunnels-underground-bunker-entrance"
        aspectRatio={aspectRatio || 1.44}
      />
    </VietnamCard>
  )
}

export const WarMuseumCard: FunctionComponent<ExtraCardProps> = ({ aspectRatio, card = {} }) => {
  const { i18n } = useCustomTranslation()
  const common = i18n.languageCode === "fr" ? commonFr : commonEn
  return (
    <VietnamCard title={common.country.vietnam.card["ho-chi-minh-war-museum"]} to="ho-chi-minh-war-museum" {...card}>
      <R2Image
        namespace="asia/vietnam/southern-vietnam/ho-chi-minh-war-museum"
        name="war-remnants-tank-chinook-helicopter"
        aspectRatio={aspectRatio || 4 / 3}
      />
    </VietnamCard>
  )
}
export const CanThoCard: FunctionComponent<ExtraCardProps> = ({ aspectRatio, card = {} }) => {
  const { i18n } = useCustomTranslation()
  const common = i18n.languageCode === "fr" ? commonFr : commonEn
  return (
    <VietnamCard title={common.country.vietnam.card["can-tho"]} to="can-tho" {...card}>
      <R2Image
        namespace="asia/vietnam/southern-vietnam/can-tho"
        name="cairang-floating-market-pineapple-boat"
        aspectRatio={aspectRatio || 3 / 2}
      />
    </VietnamCard>
  )
}

export const MyThoCard: FunctionComponent<ExtraCardProps> = ({ aspectRatio, card = {} }) => {
  const { i18n } = useCustomTranslation()
  const common = i18n.languageCode === "fr" ? commonFr : commonEn
  return (
    <VietnamCard title={common.country.vietnam.card["my-tho"]} to="my-tho" {...card}>
      <R2Image
        namespace="asia/vietnam/southern-vietnam/my-tho"
        name="my-tho-conical-hat-canal"
        aspectRatio={aspectRatio || 4 / 3}
      />
    </VietnamCard>
  )
}

export const PrepareVietnamCard: FunctionComponent<ExtraCardProps> = ({ aspectRatio, card = {} }) => {
  const { i18n } = useCustomTranslation()
  const common = i18n.languageCode === "fr" ? commonFr : commonEn
  return (
    <VietnamCard title={common.country.vietnam.card.prepare} to="prepare-vietnam" {...card}>
      <R2Image
        namespace="asia/vietnam/prepare"
        name="vietnam-travel-accessories-hats-2"
        aspectRatio={aspectRatio || 3 / 2}
      />
    </VietnamCard>
  )
}

export const TransportVietnamCard: FunctionComponent<ExtraCardProps> = ({ aspectRatio, card = {} }) => {
  const { i18n } = useCustomTranslation()
  const common = i18n.languageCode === "fr" ? commonFr : commonEn
  return (
    <VietnamCard title={common.country.vietnam.card.transport} to="transport-vietnam" {...card}>
      <R2Image
        namespace="asia/vietnam/transport"
        name="vietnam-motorbike-scenic-mountains-paddy"
        aspectRatio={aspectRatio || 1.49}
      />
    </VietnamCard>
  )
}

export const FoodVietnamCard: FunctionComponent<ExtraCardProps> = ({ fluidObject, card = {} }) => {
  const { i18n } = useCustomTranslation()
  const common = i18n.languageCode === "fr" ? commonFr : commonEn
  return (
    <VietnamCard title={common.country.vietnam.card.food} to="food-vietnam" {...card}>
      <SharedCardVietnamImages image="foodMain" fluidObject={fluidObject} />
    </VietnamCard>
  )
}

export const SouthVietnamCard: FunctionComponent<ExtraCardProps> = ({ fluidObject, card = {} }) => {
  const { i18n } = useCustomTranslation()
  const common = i18n.languageCode === "fr" ? commonFr : commonEn
  return (
    <VietnamCard
      title={common.country.vietnam.card["discover-southern-vietnam"]}
      to="discover-southern-vietnam"
      {...card}
    >
      <SharedCardVietnamImages fluidObject={fluidObject} image="discoverSouthernVietnam" />
    </VietnamCard>
  )
}
