// Official 30-second previews and artwork from the iTunes Search API
const SONGS = {
  "hustler": {
    "title": "Always Somewhere",
    "artist": "Scorpions",
    "art": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/09/ed/63/09ed635b-1fa1-fbce-cea8-7c8ea20315da/00731453478428.rgb.jpg/1000x1000bb.jpg",
    "src": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/38/d0/5a/38d05a0a-86ab-8e2b-251f-a7cf40dfa0b4/mzaf_3211734827465879152.plus.aac.p.m4a",
    "url": "https://music.apple.com/in/album/always-somewhere/1440925014?i=1440925283"
  },
  "stairway": {
    "title": "Stairway to Heaven",
    "artist": "Led Zeppelin",
    "art": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/5c/15/9b/5c159b27-95ca-b9a7-84e3-28e795fffd39/dj.kvkrpptq.jpg/1000x1000bb.jpg",
    "src": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a2/e9/c8/a2e9c8fb-e282-9e9d-b5f9-d44fadb07e1e/mzaf_13939222705716798166.plus.aac.p.m4a",
    "url": "https://music.apple.com/in/album/stairway-to-heaven/580708175?i=580708180"
  },
  "dust": {
    "title": "Another One Bites the Dust",
    "artist": "Queen",
    "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0e/93/88/0e9388c0-c842-56dc-311c-417e9c07db85/602527717517.jpg/1000x1000bb.jpg",
    "src": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b2/65/98/b26598e0-c422-7272-a3aa-8daa9cc823ed/mzaf_12576291888339552271.plus.aac.p.m4a",
    "url": "https://music.apple.com/in/album/another-one-bites-the-dust/6781074926?i=6781075002"
  },
  "hold": {
    "title": "Hold On, We're Going Home",
    "artist": "Drake & Majid Jordan",
    "art": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/14/df/2c/14df2ca7-0056-3c7f-724d-75ee42345728/13UAAIM79861.rgb.jpg/1000x1000bb.jpg",
    "src": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/07/ab/6b/07ab6bb7-f274-72a1-b232-f774aa36fe68/mzaf_1144694497644610938.plus.aac.p.m4a",
    "url": "https://music.apple.com/in/album/hold-on-were-going-home/1440872495?i=1440873033"
  },
  "arms": {
    "title": "Open Arms",
    "artist": "SZA",
    "art": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/62/93/13/6293132e-20ff-67ab-3d1f-96bb6797a6ba/196589564955.jpg/1000x1000bb.jpg",
    "src": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4f/4f/8b/4f4f8bba-284d-fcc5-bc0a-0cf873f83904/mzaf_8876993850396612637.plus.aac.p.m4a",
    "url": "https://music.apple.com/in/album/open-arms-feat-travis-scott/1658650093?i=1658650800"
  },
  "hours": {
    "title": "After Hours",
    "artist": "The Weeknd",
    "art": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/03/e1/67/03e167d6-ee05-eb32-55e9-c5040f55a8bf/20UMGIM21166.rgb.jpg/1000x1000bb.jpg",
    "src": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fe/2b/45/fe2b4561-ffd9-a87f-98ce-6833cffd70df/mzaf_1622656939899556637.plus.aac.p.m4a",
    "url": "https://music.apple.com/in/album/after-hours/1505683705?i=1505683998"
  },
  "know": {
    "title": "I KNOW ?",
    "artist": "Travis Scott",
    "art": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/7d/4f/94/7d4f9468-56e1-3a2d-7186-c8088170ef58/196871341899.jpg/1000x1000bb.jpg",
    "src": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d3/3b/e0/d33be054-39b3-ead8-1448-80a417ffd91c/mzaf_4205329156642207021.plus.aac.p.m4a",
    "url": "https://music.apple.com/in/album/i-know/1708274558?i=1708274785"
  },
  "leave": {
    "title": "leavemealone",
    "artist": "Fred again.. & Baby Keem",
    "art": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/f7/da/f7/f7daf71b-52b2-c906-1d68-eec11a75b2f6/5054197912979.jpg/1000x1000bb.jpg",
    "src": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fe/cb/47/fecb476a-cee9-cbc3-0894-62580f11ab1d/mzaf_12124886779666198890.plus.aac.p.m4a",
    "url": "https://music.apple.com/in/album/leavemealone/1720043736?i=1720043991"
  },
  "heaven": {
    "title": "Knockin' on Heaven's Door",
    "artist": "Guns N' Roses",
    "art": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/db/8e/35/db8e356d-76e8-1e10-d7cb-87870bdbfad2/18UMGIM31437.rgb.jpg/1000x1000bb.jpg",
    "src": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/25/89/c7/2589c7d3-0ff3-4c6a-9749-701905d04804/mzaf_10333496898164783588.plus.aac.p.m4a",
    "url": "https://music.apple.com/in/album/knockin-on-heavens-door/1389971138?i=1389971325"
  },
  "me": {
    "title": "4Me 4Me",
    "artist": "Malcolm Todd",
    "art": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d0/06/1f/d0061f04-bcae-f9a1-8126-830c04fa32db/196871971188.jpg/1000x1000bb.jpg",
    "src": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/71/8e/06/718e0624-12d0-da02-8c49-0a79b2105731/mzaf_9346290874676462860.plus.aac.p.m4a",
    "url": "https://music.apple.com/in/album/4me-4me/1738257523?i=1738258386"
  },
  "fate": {
    "title": "Call It Fate, Call It Karma",
    "artist": "The Strokes",
    "art": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/9c/ae/7a/9cae7a72-29ed-08aa-1b42-913776bbb6ec/886443855571.jpg/1000x1000bb.jpg",
    "src": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a6/bd/b5/a6bdb520-5e8a-8776-12f2-dcad8dd431fd/mzaf_13443337237438870273.plus.aac.p.m4a",
    "url": "https://music.apple.com/in/album/call-it-fate-call-it-karma/601140186?i=601140646"
  }
};
