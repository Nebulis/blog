import React, { FunctionComponent } from "react"
import { Card } from "../../../card"
import { cambodiaPrimaryColor, cambodiaPrimaryColorDarker } from "./cambodia.variables"
import styled from "@emotion/styled"
import { ExtraCardProps } from "../../../../types/shared"
import { useCustomTranslation } from "../../../../i18n-hook"
import { SharedCardCambodiaImages } from "../../../images/asia/cambodia/shared-card-cambodia-images"
import commonFr from "../../../../locales/fr/common.json"
import commonEn from "../../../../locales/en/common.json"
import { R2Image } from "../../../images/layout"

export const CambodiaCard = styled(Card)`
  .tags a {
    color: ${cambodiaPrimaryColor};
  }
  .tags a:hover {
    border-bottom: 1px solid ${cambodiaPrimaryColorDarker};
  }
  .show-more {
    color: ${cambodiaPrimaryColor};
  }
`

export const DiscoverCambodiaCard: FunctionComponent<ExtraCardProps> = ({ aspectRatio = 4 / 3, card = {} }) => {
  const { i18n } = useCustomTranslation()
  const common = i18n.languageCode === "fr" ? commonFr : commonEn
  return (
    <CambodiaCard title={common.country.cambodia.card["discover-cambodia"]} to="discover-cambodia" {...card}>
      <R2Image
        namespace={"asia/cambodia/discover-cambodia"}
        name="angkor-wat-temple-reflection-pond"
        aspectRatio={aspectRatio}
      />
    </CambodiaCard>
  )
}

export const AngkorWatCard: FunctionComponent<ExtraCardProps> = ({ aspectRatio = 4 / 3, card = {} }) => {
  const { i18n } = useCustomTranslation()
  const common = i18n.languageCode === "fr" ? commonFr : commonEn
  return (
    <CambodiaCard title={common.country.cambodia.card["angkor-wat"]} to="angkor-wat" {...card}>
      <R2Image namespace={"asia/cambodia/angkor-wat"} name="angkor-thom-south-gate-statues" aspectRatio={aspectRatio} />
    </CambodiaCard>
  )
}

export const KampongPhlukCard: FunctionComponent<ExtraCardProps> = ({ aspectRatio = 4 / 3, card = {} }) => {
  const { i18n } = useCustomTranslation()
  const common = i18n.languageCode === "fr" ? commonFr : commonEn
  return (
    <CambodiaCard title={common.country.cambodia.card["kampong-phluk"]} to="kampong-phluk" {...card}>
      <R2Image
        namespace={"asia/cambodia/kampong-phluk"}
        name="kampong-phluk-stilt-houses-boats"
        aspectRatio={aspectRatio}
      />
    </CambodiaCard>
  )
}

export const TuolSlengCard: FunctionComponent<ExtraCardProps> = ({ fluidObject, card = {} }) => {
  const { i18n } = useCustomTranslation()
  const common = i18n.languageCode === "fr" ? commonFr : commonEn
  return (
    <CambodiaCard
      title={common.country.cambodia.card["tuol-sleng-genocide-museum"]}
      to="tuol-sleng-genocide-museum"
      {...card}
    >
      <SharedCardCambodiaImages image="tuolSleng" fluidObject={fluidObject} />
    </CambodiaCard>
  )
}
