# Prepares the nine Pixabay tracks: same loudness, at most 105 seconds, soft ending, small files. Usage: bash tracks.sh <downloads> <out>
D="$1"; O="$2"
one() { # id, file, seconds, fade
  local a="atrim=0:$3,asetpts=PTS-STARTPTS"
  local m=$(ffmpeg -hide_banner -nostats -i "$D/$2.mp3" -af "$a,loudnorm=I=-17:TP=-1.5:LRA=11:print_format=json" -f null - 2>&1 | grep -E '"input_|"target_offset' | sed 's/[",]//g')
  v() { echo "$m" | grep "$1 " | awk '{print $3}'; }
  ffmpeg -v error -y -i "$D/$2.mp3" -map 0:a -map_metadata -1 -af "$a,loudnorm=I=-17:TP=-1.5:LRA=11:linear=true:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset),aresample=44100,afade=t=out:st=$(awk "BEGIN{print $3-$4}"):d=$4" -c:a libmp3lame -b:a 128k "$O/$1.mp3"
}
one lobby    mainpage 101.6 0.4 &
one snap     snap2recipe 105 4 &
one fraud    velariomusic-lofi-beats-581277 105 4 &
one rbi      andriih-acoustic-acoustic-music-576229 105 4 &
one recovery andriig-no-copyright-music-653759 105 4 &
wait
one search   andriih-soft-elegant-logo-654734 15.2 0.3 &
one hinglish 51604229-upbeat-travel-guitar-608930 105 4 &
one quant    andriig-background-music-background-logo-656346 24.8 0.3 &
one trader   sub_clair-lofi-beats-instrumental-648333 105 4 &
wait
