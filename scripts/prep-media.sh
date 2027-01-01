#!/bin/bash
set -e
out=public/media/work
enc() {
  src="$1"; slug="$2"
  ffmpeg -y -v error -i "showreel/$src" -t 75 \
    -vf "scale='if(gt(iw,ih),1280,-2)':'if(gt(iw,ih),-2,1280)',format=yuv420p" \
    -c:v libx264 -preset veryfast -crf 30 -c:a aac -b:a 96k -ac 2 \
    -movflags +faststart "$out/$slug.mp4"
  ffmpeg -y -v error -ss 3 -i "$out/$slug.mp4" -frames:v 1 -vf "scale='min(960,iw)':-2" -q:v 4 "$out/$slug.jpg"
  echo "done $slug $(du -h "$out/$slug.mp4" | cut -f1)"
}
enc "Matrix scent Ads.mp4" matrix-scent-ad
enc "Dmy Sweatshirt ( Transition).mp4" dmy-sweatshirt-transition
enc "SAKI CLOTH .mp4" saki-cloth
enc "Nike talking head video-.mp4" merch-by-nini-founder-interview
enc "wema bank commissioning.mp4" wema-bank-commissioning
enc "cool jallabiya zoo.mp4" cool-jallabiya
enc "filmfest dAY 1 HIGHLIGHT.mp4" arewa-film-festival-day-1
enc "ADUSTECH 5TH CONVOCATION.mp4" adustech-convocation
enc "COderina Day 1.mp4" coderina-day-1
enc "Couch Day 1.mp4" couch-day-1
enc "AT Love Story.mov" at-love-story
enc "Nimeche Arrival .mp4" nimeche-arrival
enc "community the bucket list.mp4" community-bucket-list
enc "Mc Anthony Ted X .mp4" mc-anthony-tedx
enc "Relationship First Guest.mp4" relationship-first-guest
enc "New Jamie pajel -enhanced-v2.mp4" jamie-pajel
# hero loop from wema drone
ffmpeg -y -v error -ss 2 -i "showreel/wema bank commissioning.mp4" -t 10 \
  -vf "scale=1600:-2,format=yuv420p" -an -c:v libx264 -preset veryfast -crf 30 \
  -movflags +faststart public/media/site/hero-loop.mp4
echo "done hero-loop $(du -h public/media/site/hero-loop.mp4 | cut -f1)"
