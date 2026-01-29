import Script from 'next/script'

export default function RDStationScript() {
  return (
    <Script
      id="rd-station-loader"
      src="https://d335luupugsy2.cloudfront.net/js/loader-scripts/8e1c14c7-3286-48dc-9295-d0a82b47adf4-loader.js"
      strategy="afterInteractive"
    />
  )
}
