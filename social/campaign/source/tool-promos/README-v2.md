# Vital Strike promo v2 (slow-motion explosion)

Built from v1 (22 s, 9:16, silent). One explosion only: v1 frames 282-335 slowed 3x with motion interpolation, the second (sink) explosion removed.

    ffmpeg -i vital-strike-promo-v1.mp4 -filter_complex "[0:v]split=3[a][b][c];[a]trim=start_frame=0:end_frame=282,setpts=PTS-STARTPTS[s1];[b]trim=start_frame=282:end_frame=336,setpts=3*(PTS-STARTPTS),minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1[s2];[c]trim=start_frame=518,setpts=PTS-STARTPTS[s3];[s1][s2][s3]concat=n=3:v=1,format=yuv420p[v]" -map "[v]" -r 30 -c:v libx264 -crf 18 -movflags +faststart vital-strike-promo-v2-slowmo.mp4

# v3 ad (Dec 17): compose_v3.py re-titles v1/v2 frames (shorter gameplay, how-it-works headlines), then muxes her Summit track (Meta Sound Collection), 2 s fade out.
