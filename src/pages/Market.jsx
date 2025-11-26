"use client"

import { useEffect, useRef, useState } from "react"
import Header from "../components/layout/Header"
import "../styles/pages/Market.css"

const Market = () => {
    const mapContainer = useRef(null)
    const [map, setMap] = useState(null)
    const [sidebarOpen, setSidebarOpen] = useState(true)
    const [selectedStore, setSelectedStore] = useState(null)
    const [stores, setStores] = useState([])
    const [loading, setLoading] = useState(false)
    const [markers, setMarkers] = useState([])
    const [customOverlays, setCustomOverlays] = useState([])
    const [infoWindow, setInfoWindow] = useState(null)
    const [searchKeyword, setSearchKeyword] = useState("")
    const [searchType, setSearchType] = useState("keyword") // 'keyword' 또는 'address'
    const [addressMarker, setAddressMarker] = useState(null)
    const [myLocationMarker, setMyLocationMarker] = useState(null)
    const [myLocation, setMyLocation] = useState(null)

    // 지역별 검색 상태
    const [selectedCity, setSelectedCity] = useState("")
    const [selectedDistrict, setSelectedDistrict] = useState("")

    const defaultSearchKeywords = [
        "로컬푸드",
        "로컬푸드직매장",
        "농협 로컬푸드",
        "농산물직매장",
        "친환경농산물",
        "농협직매장",
        "농협하나로마트 로컬푸드",
        "지역농산물",
        "농민장터",
        "농부시장",
    ]

    // 지역 데이터
    const regionData = {
        전국: ["전체"],
        서울특별시: [
            "강남구",
            "강동구",
            "강북구",
            "강서구",
            "관악구",
            "광진구",
            "구로구",
            "금천구",
            "노원구",
            "도봉구",
            "동대문구",
            "동작구",
            "마포구",
            "서대문구",
            "서초구",
            "성동구",
            "성북구",
            "송파구",
            "양천구",
            "영등포구",
            "용산구",
            "은평구",
            "종로구",
            "중구",
            "중랑구",
        ],
        부산광역시: [
            "강서구",
            "금정구",
            "기장군",
            "남구",
            "동구",
            "동래구",
            "부산진구",
            "북구",
            "사상구",
            "사하구",
            "서구",
            "수영구",
            "연제구",
            "영도구",
            "중구",
            "해운대구",
        ],
        대구광역시: ["남구", "달서구", "달성군", "동구", "북구", "서구", "수성구", "중구"],
        인천광역시: ["강화군", "계양구", "남동구", "동구", "미추홀구", "부평구", "서구", "연수구", "옹진군", "중구"],
        광주광역시: ["광산구", "남구", "동구", "북구", "서구"],
        대전광역시: ["대덕구", "동구", "서구", "��성구", "중구"],
        울산광역시: ["남구", "동구", "북구", "울주군", "중구"],
        세종특별자치시: ["세종시"],
        경기도: [
            "가평군",
            "고양시",
            "과천시",
            "광명시",
            "광주시",
            "구리시",
            "군포시",
            "김포시",
            "남양주시",
            "동두천시",
            "부천시",
            "성남시",
            "수원시",
            "시흥시",
            "안산시",
            "안성시",
            "안양시",
            "양주시",
            "양평군",
            "여주시",
            "연천군",
            "오산시",
            "용인시",
            "의왕시",
            "의정부시",
            "이천시",
            "파주시",
            "평택시",
            "포천시",
            "하남시",
            "화성시",
        ],
        강원도: [
            "강릉시",
            "고성군",
            "동해시",
            "삼척시",
            "속초시",
            "양구군",
            "양양군",
            "영월군",
            "원주시",
            "인제군",
            "정선군",
            "철원군",
            "춘천시",
            "태백시",
            "평창군",
            "홍천군",
            "화천군",
            "횡성군",
        ],
        충청북도: [
            "괴산군",
            "단양군",
            "보은군",
            "영동군",
            "옥천군",
            "음성군",
            "제천시",
            "진천군",
            "청주시",
            "충주시",
            "증평군",
        ],
        충청남도: [
            "계룡시",
            "공주시",
            "금산군",
            "논산시",
            "당진시",
            "보령시",
            "부여군",
            "서산시",
            "서천군",
            "아산시",
            "예산군",
            "천안시",
            "청양군",
            "태안군",
            "홍성군",
        ],
        전라북도: [
            "고창군",
            "군산시",
            "김제시",
            "남원시",
            "무주군",
            "부안군",
            "순창군",
            "완주군",
            "익산시",
            "임실군",
            "장수군",
            "전주시",
            "정읍시",
            "진안군",
        ],
        전라남도: [
            "강진군",
            "고흥군",
            "곡성군",
            "광양시",
            "구례군",
            "나주시",
            "담양군",
            "목포시",
            "무안군",
            "보성군",
            "순천시",
            "신안군",
            "여수시",
            "영광군",
            "영암군",
            "완도군",
            "장성군",
            "장흥군",
            "진도군",
            "함평군",
            "해남군",
            "화순군",
        ],
        경상북도: [
            "경산시",
            "경주시",
            "고령군",
            "구미시",
            "군위군",
            "김천시",
            "문경시",
            "봉화군",
            "상주시",
            "성주군",
            "안동시",
            "영덕군",
            "영양군",
            "영주시",
            "영천시",
            "예천군",
            "울릉군",
            "울진군",
            "의성군",
            "청도군",
            "청송군",
            "칠곡군",
            "포항시",
        ],
        경상남도: [
            "거제시",
            "거창군",
            "고성군",
            "김해시",
            "남해군",
            "밀양시",
            "사천시",
            "산청군",
            "양산시",
            "의령군",
            "진주시",
            "창녕군",
            "창원시",
            "통영시",
            "하동군",
            "함안군",
            "함양군",
            "합천군",
        ],
        제주특별자치도: ["서귀포시", "제주시"],
    }

    // 지역 변경 핸들러 (새로 추가)
    const handleCityChange = (city) => {
        setSelectedCity(city)
        setSelectedDistrict("") // 도시가 변경되면 구/군 초기화
        if (city === "전국") {
            // 전국 선택 시 바로 검색
            searchByRegion()
        } else if (city) {
            // 다른 도시 선택 시 해당 도시의 구/군 목록만 표시
            // searchByRegion() 호출은 지역 선택 후 버튼 클릭 시 이루어지도록 수정
        }
    }

    // 지역 변경 핸들러 (새로 추가)
    const handleDistrictChange = (district) => {
        setSelectedDistrict(district)
        // 지역 선택 후 바로 검색 실행 (선택사항, 버튼 클릭으로 변경 가능)
        if (selectedCity && district) {
            searchByRegion()
        }
    }

    useEffect(() => {
        // 카카오맵 초기화 스크립트
        const script = document.createElement("script")
        script.async = true
        script.src = `//dapi.kakao.com/v2/maps/sdk.js?appkey=17edc69e31a0fce085d89e16148d725b&libraries=services&autoload=false`
        document.head.appendChild(script)

        script.onload = () => {
            window.kakao.maps.load(() => {
                const initializeMap = (lat, lng, isUserLocation = false) => {
                    const options = {
                        center: new window.kakao.maps.LatLng(lat, lng),
                        level: 7,
                        maxLevel: 11,
                    }
                    const kakaoMap = new window.kakao.maps.Map(mapContainer.current, options)
                    setMap(kakaoMap)

                    kakaoMap.setCenter(new window.kakao.maps.LatLng(lat, lng))

                    if (isUserLocation) {
                        const position = new window.kakao.maps.LatLng(lat, lng)
                        setMyLocation({ lat, lng })

                        // 내 위치 커스텀 오버레이 생성
                        const myLocationContent = document.createElement("div")
                        myLocationContent.className = "my-location-marker"
                        myLocationContent.innerHTML = `
              <div style="
                width: 20px;
                height: 20px;
                background: #4285F4;
                border: 3px solid white;
                border-radius: 50%;
                box-shadow: 0 2px 6px rgba(0,0,0,0.3);
              "></div>
              <div style="
                width: 40px;
                height: 40px;
                background: rgba(66, 133, 244, 0.2);
                border-radius: 50%;
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                z-index: -1;
              "></div>
            `

                        const myMarkerOverlay = new window.kakao.maps.CustomOverlay({
                            position: position,
                            content: myLocationContent,
                            map: kakaoMap,
                            yAnchor: 0.5,
                            xAnchor: 0.5,
                            zIndex: 5,
                        })

                        setMyLocationMarker(myMarkerOverlay)
                    }

                    // 지도 로드 후 매장 검색
                    searchStoresInCurrentView(kakaoMap)

                    // 지도 이동 이벤트 리스너 추가
                    let searchTimeout = null
                    window.kakao.maps.event.addListener(kakaoMap, "idle", () => {
                        if (searchTimeout) {
                            clearTimeout(searchTimeout)
                        }
                        searchTimeout = setTimeout(() => {
                            searchStoresInCurrentView(kakaoMap)
                        }, 500)
                    })

                    // 지도 클릭 시 인포윈도우 닫기
                    window.kakao.maps.event.addListener(kakaoMap, "click", () => {
                        if (window.currentInfoWindow) {
                            window.currentInfoWindow.setMap(null)
                            window.currentInfoWindow = null
                        }
                        setInfoWindow(null)
                        setSelectedStore(null)
                    })
                }

                // 사용자 현재 위치 가져오기
                if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(
                        (position) => {
                            // 위치 정보 성공적으로 가져옴
                            const lat = position.coords.latitude
                            const lng = position.coords.longitude
                            initializeMap(lat, lng, true)
                        },
                        (error) => {
                            // 위치 정보 가져오기 실패 시 서울 중심으로 기본 설정
                            console.log("위치 정보를 가져올 수 없습니다. 기본 위치(서울)로 설정합니다.", error)
                            initializeMap(37.5665, 126.978, false)
                        },
                        {
                            enableHighAccuracy: false,
                            timeout: 10000,
                            maximumAge: 60000,
                        },
                    )
                } else {
                    // Geolocation을 지원하지 않는 브라우저
                    console.log("이 브라우저는 위치 정보를 지원하지 않습니다. 기본 위치(서울)로 설정합니다.")
                    initializeMap(37.5665, 126.978, false)
                }
            })
        }

        return () => {
            if (document.head.contains(script)) {
                document.head.removeChild(script)
            }
        }
    }, [])

    // 전국 검색 함수
    const searchNationwide = async () => {
        if (!map) return

        setLoading(true)
        setSearchType("nationwide")

        // 기존 주소 마커 제거
        if (addressMarker) {
            addressMarker.setMap(null)
        }

        // 지도를 한국 전체 중심으로 이동
        const koreaCenter = new window.kakao.maps.LatLng(36.5, 127.5) // 한국 중심 좌표
        map.setCenter(koreaCenter)
        map.setLevel(10) // 전국을 볼 수 있는 줌 레벨

        // 전국 로컬푸드 매장 검색
        await searchStoresNationwide()
    }

    // 전국 매장 검색 함수
    const searchStoresNationwide = async () => {
        if (!window.kakao || !window.kakao.maps || !window.kakao.maps.services) {
            console.error("카카오맵 서비스가 로드되지 않았습니다.")
            return
        }

        const ps = new window.kakao.maps.services.Places()
        const allStores = []

        // 기존 마커와 커스텀 오버레이 제거
        markers.forEach((marker) => marker.setMap(null))
        customOverlays.forEach((overlay) => overlay.setMap(null))
        if (infoWindow) {
            infoWindow.setMap(null)
            setInfoWindow(null)
        }
        const newMarkers = []
        const newOverlays = []

        try {
            // 각 키워드별로 검색 실행 (전국 검색)
            for (const keyword of defaultSearchKeywords) {
                await new Promise((resolve) => {
                    const searchOptions = {
                        size: 15, // 검색 결과 개수
                        // bounds나 location 없이 전국 검색
                    }

                    ps.keywordSearch(
                        keyword,
                        (data, status) => {
                            if (status === window.kakao.maps.services.Status.OK) {
                                // 하나로마트 제외 필터링
                                const filteredData = data.filter(
                                    (place) => !place.place_name.includes("하나로마트") && !place.place_name.includes("하나로 마트"),
                                )

                                // 검색 결과를 매장 데이터로 변환
                                const storeData = filteredData.map((place, index) => ({
                                    id: `${keyword}-${place.id}-${index}`,
                                    name: place.place_name,
                                    type: getStoreType(place.place_name, place.category_name),
                                    address: place.address_name,
                                    roadAddress: place.road_address_name,
                                    distance: calculateDistance(map.getCenter().getLat(), map.getCenter().getLng(), place.y, place.x),
                                    phone: place.phone || "전화번호 없음",
                                    hours: "영업시간 정보 없음",
                                    lat: Number.parseFloat(place.y),
                                    lng: Number.parseFloat(place.x),
                                    placeUrl: place.place_url,
                                    categoryName: place.category_name,
                                    jibunAddress: place.address_name,
                                    zipcode: place.id.slice(0, 5),
                                }))

                                // 중복 제거 (같은 장소 ID로 필터링)
                                const uniqueStores = storeData.filter(
                                    (store) =>
                                        !allStores.some(
                                            (existingStore) => existingStore.lat === store.lat && existingStore.lng === store.lng,
                                        ),
                                )

                                allStores.push(...uniqueStores)

                                // 마커와 커스텀 오버레이 생성
                                uniqueStores.forEach((store) => {
                                    const position = new window.kakao.maps.LatLng(store.lat, store.lng)

                                    // 마커 이미지 설정
                                    const markerImageSrc = getMarkerImage(store.type)
                                    const imageSize = new window.kakao.maps.Size(24, 35)
                                    const markerImage = new window.kakao.maps.MarkerImage(markerImageSrc, imageSize)

                                    const marker = new window.kakao.maps.Marker({
                                        position: position,
                                        map: map,
                                        image: markerImage,
                                    })

                                    // 커스텀 오버레이 생성 (매장명 표시용)
                                    const content = document.createElement("div")
                                    content.className = "custom-overlay"
                                    content.innerHTML = `
                    <div style="background: white; padding: 5px 10px; border: 1px solid #ccc; border-radius: 2px; font-size: 12px; white-space: nowrap; text-align: center;">
                      ${store.name}
                    </div>
                  `

                                    const customOverlay = new window.kakao.maps.CustomOverlay({
                                        position: position,
                                        content: content,
                                        yAnchor: 2.2,
                                        zIndex: 1,
                                        map: null,
                                    })

                                    // 마커 호버 이벤트
                                    window.kakao.maps.event.addListener(marker, "mouseover", () => {
                                        newOverlays.forEach((overlay) => overlay.setMap(null))
                                        customOverlay.setMap(map)
                                    })

                                    window.kakao.maps.event.addListener(marker, "mouseout", () => {
                                        customOverlay.setMap(null)
                                    })

                                    // 마커 클릭 이벤트
                                    window.kakao.maps.event.addListener(marker, "click", (e) => {
                                        if (e) {
                                            e.preventDefault && e.preventDefault()
                                            e.stopPropagation && e.stopPropagation()
                                        }

                                        if (window.currentInfoWindow) {
                                            window.currentInfoWindow.setMap(null)
                                        }
                                        if (infoWindow) {
                                            infoWindow.setMap(null)
                                        }

                                        const infoContent = document.createElement("div")
                                        infoContent.className = "store-info-window"

                                        infoContent.addEventListener("click", (e) => {
                                            e.stopPropagation()
                                        })

                                        infoContent.addEventListener("mousedown", (e) => {
                                            e.stopPropagation()
                                        })

                                        infoContent.innerHTML = `
                      <div style="position:relative; width:350px; max-width:90vw; background:white; border-radius:5px; padding:0; box-shadow:0 2px 6px rgba(0,0,0,0.3);">
                        <div style="padding:15px 20px; border-bottom:1px solid #eee;">
                          <h3 style="margin:0; font-size:16px; font-weight:bold; color:#333; overflow:visible; white-space:normal; word-break:keep-all; line-height:1.5;">
                            ${store.name}
                          </h3>
                        </div>
                        <div style="padding:15px 20px;">
                          <p style="margin:8px 0; font-size:14px; color:#333; overflow:visible; white-space:normal; word-break:keep-all; line-height:1.5;">${store.roadAddress || store.address}</p>
                          <p style="margin:8px 0; font-size:14px; color:#333; overflow:visible; white-space:normal; word-break:keep-all; line-height:1.5;">(우) ${store.zipcode} (지번) ${store.jibunAddress}</p>
                          <p style="margin:8px 0; font-size:14px; color:#333; overflow:visible; white-space:normal; word-break:keep-all; line-height:1.5;">${store.phone}</p>
                        </div>
                        <div style="padding:10px 20px; border-top:1px solid #eee;">
                          <a href="${store.placeUrl || "#"}" target="_blank" rel="noopener noreferrer" style="color:#4d94ff; text-decoration:none; font-size:14px; display:inline-block;" onclick="event.stopPropagation();">상세보기</a>
                        </div>
                        <button onclick="window.closeInfoWindow()" style="position:absolute; top:10px; right:10px; background:none; border:none; cursor:pointer; font-size:20px; color:#999;">×</button>
                      </div>
                    `

                                        const newInfoWindow = new window.kakao.maps.CustomOverlay({
                                            position: position,
                                            content: infoContent,
                                            map: map,
                                            yAnchor: 1.15,
                                            zIndex: 10,
                                        })

                                        window.currentInfoWindow = newInfoWindow
                                        setInfoWindow(newInfoWindow)
                                        setSelectedStore(store)

                                        map.setCenter(position)
                                        if (map.getLevel() > 3) {
                                            map.setLevel(3)
                                        }
                                    })

                                    newMarkers.push(marker)
                                    newOverlays.push(customOverlay)
                                })
                            }
                            resolve()
                        },
                        searchOptions,
                    )
                })
            }

            // 거리순으로 정렬
            allStores.sort((a, b) => {
                const distanceA = Number.parseFloat(a.distance.replace(/[km]/g, ""))
                const distanceB = Number.parseFloat(b.distance.replace(/[km]/g, ""))
                return distanceA - distanceB
            })

            setStores(allStores)
            setMarkers(newMarkers)
            setCustomOverlays(newOverlays)
        } catch (error) {
            console.error("매장 검색 중 오류 발생:", error)
        } finally {
            setLoading(false)
        }
    }

    // 지역별 검색 함수
    const searchByRegion = async () => {
        if (!selectedCity || !selectedDistrict || !map) return

        // 전국 검색인 경우
        if (selectedCity === "전국" && selectedDistrict === "전체") {
            await searchNationwide()
            return
        }

        const searchAddress = `${selectedCity} ${selectedDistrict}`
        setLoading(true)
        setSearchType("address")

        // 기존 주소 마커 제거
        if (addressMarker) {
            addressMarker.setMap(null)
        }

        // 주소-좌표 변환 객체 생성
        const geocoder = new window.kakao.maps.services.Geocoder()

        // 주소로 좌표 검색
        geocoder.addressSearch(searchAddress, (result, status) => {
            if (status === window.kakao.maps.services.Status.OK) {
                const coords = new window.kakao.maps.LatLng(result[0].y, result[0].x)

                // 지도 중심을 검색된 지역으로 이동
                map.setCenter(coords)
                map.setLevel(5) // 구/군 단위에 적절한 줌 레벨로 조정

                // 지역 주변 로컬푸드 매장 검색 (더 작은 반경으로)
                searchStoresAroundLocationWithFilter(coords, selectedCity, selectedDistrict)
            } else {
                alert("해당 지역을 찾을 수 없습니다. 다시 시도해주세요.")
                setLoading(false)
            }
        })
    }

    // 특정 위치 주변의 매장 검색 (지역 필터링 포함)
    const searchStoresAroundLocationWithFilter = async (location, city, district) => {
        if (!window.kakao || !window.kakao.maps || !window.kakao.maps.services) {
            console.error("카카오맵 서비스가 로드되지 않았습니다.")
            return
        }

        const ps = new window.kakao.maps.services.Places()
        const allStores = []

        // 기존 마커와 커스텀 오버레이 제거 (주소 마커는 유지)
        markers.forEach((marker) => marker.setMap(null))
        customOverlays.forEach((overlay) => overlay.setMap(null))
        if (infoWindow) {
            infoWindow.setMap(null)
            setInfoWindow(null)
        }
        const newMarkers = []
        const newOverlays = []

        try {
            // 각 키워드별로 검색 실행
            for (const keyword of defaultSearchKeywords) {
                await new Promise((resolve) => {
                    const searchOptions = {
                        location: location, // 검색 중심 위치
                        radius: 5000, // 5km 반경 내 검색 (더 작게 조정)
                        size: 15, // 검색 결과 개수
                    }

                    ps.keywordSearch(
                        keyword,
                        (data, status) => {
                            if (status === window.kakao.maps.services.Status.OK) {
                                // 하나로마트 제외 및 지역 필터링
                                const filteredData = data.filter((place) => {
                                    const isNotHanaro =
                                        !place.place_name.includes("하나로마트") && !place.place_name.includes("하나로 마트")

                                    // 주소에 선택한 구/군이 포함되어 있는지 확인
                                    const addressMatch =
                                        place.address_name.includes(district) ||
                                        (place.road_address_name && place.road_address_name.includes(district))

                                    return isNotHanaro && addressMatch
                                })

                                // 검색 결과를 매장 데이터로 변환
                                const storeData = filteredData.map((place, index) => ({
                                    id: `${keyword}-${place.id}-${index}`,
                                    name: place.place_name,
                                    type: getStoreType(place.place_name, place.category_name),
                                    address: place.address_name,
                                    roadAddress: place.road_address_name,
                                    distance: calculateDistance(location.getLat(), location.getLng(), place.y, place.x),
                                    phone: place.phone || "전화번호 없음",
                                    hours: "영업시간 정보 없음",
                                    lat: Number.parseFloat(place.y),
                                    lng: Number.parseFloat(place.x),
                                    placeUrl: place.place_url,
                                    categoryName: place.category_name,
                                    jibunAddress: place.address_name,
                                    zipcode: place.id.slice(0, 5),
                                }))

                                // 중복 제거 (같은 장소 ID로 필터링)
                                const uniqueStores = storeData.filter(
                                    (store) =>
                                        !allStores.some(
                                            (existingStore) => existingStore.lat === store.lat && existingStore.lng === store.lng,
                                        ),
                                )

                                allStores.push(...uniqueStores)

                                // 마커와 커스텀 오버레이 생성 (기존 코드와 동일)
                                uniqueStores.forEach((store) => {
                                    const position = new window.kakao.maps.LatLng(store.lat, store.lng)

                                    // 마커 이미지 설정
                                    const markerImageSrc = getMarkerImage(store.type)
                                    const imageSize = new window.kakao.maps.Size(24, 35)
                                    const markerImage = new window.kakao.maps.MarkerImage(markerImageSrc, imageSize)

                                    const marker = new window.kakao.maps.Marker({
                                        position: position,
                                        map: map,
                                        image: markerImage,
                                    })

                                    // 커스텀 오버레이 생성 (매장명 표시용)
                                    const content = document.createElement("div")
                                    content.className = "custom-overlay"
                                    content.innerHTML = `
                    <div style="background: white; padding: 5px 10px; border: 1px solid #ccc; border-radius: 2px; font-size: 12px; white-space: nowrap; text-align: center;">
                      ${store.name}
                    </div>
                  `

                                    const customOverlay = new window.kakao.maps.CustomOverlay({
                                        position: position,
                                        content: content,
                                        yAnchor: 2.2,
                                        zIndex: 1,
                                        map: null,
                                    })

                                    // 마커 호버 이벤트
                                    window.kakao.maps.event.addListener(marker, "mouseover", () => {
                                        newOverlays.forEach((overlay) => overlay.setMap(null))
                                        customOverlay.setMap(map)
                                    })

                                    window.kakao.maps.event.addListener(marker, "mouseout", () => {
                                        customOverlay.setMap(null)
                                    })

                                    // 마커 클릭 이벤트 (기존 코드와 동일)
                                    window.kakao.maps.event.addListener(marker, "click", (e) => {
                                        if (e) {
                                            e.preventDefault && e.preventDefault()
                                            e.stopPropagation && e.stopPropagation()
                                        }

                                        if (window.currentInfoWindow) {
                                            window.currentInfoWindow.setMap(null)
                                        }
                                        if (infoWindow) {
                                            infoWindow.setMap(null)
                                        }

                                        const infoContent = document.createElement("div")
                                        infoContent.className = "store-info-window"

                                        infoContent.addEventListener("click", (e) => {
                                            e.stopPropagation()
                                        })

                                        infoContent.addEventListener("mousedown", (e) => {
                                            e.stopPropagation()
                                        })

                                        infoContent.innerHTML = `
                      <div style="position:relative; width:350px; max-width:90vw; background:white; border-radius:5px; padding:0; box-shadow:0 2px 6px rgba(0,0,0,0.3);">
                        <div style="padding:15px 20px; border-bottom:1px solid #eee;">
                          <h3 style="margin:0; font-size:16px; font-weight:bold; color:#333; overflow:visible; white-space:normal; word-break:keep-all; line-height:1.5;">
                            ${store.name}
                          </h3>
                        </div>
                        <div style="padding:15px 20px;">
                          <p style="margin:8px 0; font-size:14px; color:#333; overflow:visible; white-space:normal; word-break:keep-all; line-height:1.5;">${store.roadAddress || store.address}</p>
                          <p style="margin:8px 0; font-size:14px; color:#333; overflow:visible; white-space:normal; word-break:keep-all; line-height:1.5;">(우) ${store.zipcode} (지번) ${store.jibunAddress}</p>
                          <p style="margin:8px 0; font-size:14px; color:#333; overflow:visible; white-space:normal; word-break:keep-all; line-height:1.5;">${store.phone}</p>
                        </div>
                        <div style="padding:10px 20px; border-top:1px solid #eee;">
                          <a href="${store.placeUrl || "#"}" target="_blank" rel="noopener noreferrer" style="color:#4d94ff; text-decoration:none; font-size:14px; display:inline-block;" onclick="event.stopPropagation();">상세보기</a>
                        </div>
                        <button onclick="window.closeInfoWindow()" style="position:absolute; top:10px; right:10px; background:none; border:none; cursor:pointer; font-size:20px; color:#999;">×</button>
                      </div>
                    `

                                        const newInfoWindow = new window.kakao.maps.CustomOverlay({
                                            position: position,
                                            content: infoContent,
                                            map: map,
                                            yAnchor: 1.15,
                                            zIndex: 10,
                                        })

                                        window.currentInfoWindow = newInfoWindow
                                        setInfoWindow(newInfoWindow)
                                        setSelectedStore(store)

                                        map.setCenter(position)
                                        if (map.getLevel() > 3) {
                                            map.setLevel(3)
                                        }
                                    })

                                    newMarkers.push(marker)
                                    newOverlays.push(customOverlay)
                                })
                            }
                            resolve()
                        },
                        searchOptions,
                    )
                })
            }

            // 거리순으로 정렬
            allStores.sort((a, b) => {
                const distanceA = Number.parseFloat(a.distance.replace(/[km]/g, ""))
                const distanceB = Number.parseFloat(b.distance.replace(/[km]/g, ""))
                return distanceA - distanceB
            })

            setStores(allStores)
            setMarkers(newMarkers)
            setCustomOverlays(newOverlays)
        } catch (error) {
            console.error("매장 검색 중 오류 발생:", error)
        } finally {
            setLoading(false)
        }
    }

    // 현재 지도 영역에서 매장 검색
    const searchStoresInCurrentView = async (kakaoMap) => {
        if (!window.kakao || !window.kakao.maps || !window.kakao.maps.services) {
            console.error("카카오맵 서비스가 로드되지 않았습니다.")
            return
        }

        setLoading(true)
        const ps = new window.kakao.maps.services.Places()
        const allStores = []

        // 기존 마커와 커스텀 오버레이 제거
        markers.forEach((marker) => marker.setMap(null))
        customOverlays.forEach((overlay) => overlay.setMap(null))
        if (infoWindow) {
            infoWindow.setMap(null)
            setInfoWindow(null)
        }
        const newMarkers = []
        const newOverlays = []

        // 현재 지도 영역 가져오기
        const bounds = kakaoMap.getBounds()
        const sw = bounds.getSouthWest() // 남서쪽 좌표
        const ne = bounds.getNorthEast() // 북동쪽 좌표

        try {
            // 각 키워드별로 검색 실행
            for (const keyword of defaultSearchKeywords) {
                await new Promise((resolve) => {
                    const searchOptions = {
                        bounds: bounds, // 현재 지도 영역으로 검색 제한
                        size: 15, // 검색 결과 개수
                    }

                    ps.keywordSearch(
                        keyword,
                        (data, status) => {
                            if (status === window.kakao.maps.services.Status.OK) {
                                const filteredData = data.filter((place) => {
                                    const name = place.place_name.toLowerCase()
                                    const category = place.category_name || ""

                                    // 음식점/카페/식당 카테고리만 확실히 제외
                                    if (
                                        category.includes("음식점") ||
                                        category.includes("카페") ||
                                        category.includes("커피") ||
                                        category.includes("베이커리") ||
                                        category.includes("치킨") ||
                                        category.includes("피자") ||
                                        category.includes("분식")
                                    ) {
                                        return false
                                    }

                                    // 로컬푸드, 직매장, 농산물, 농협, 장터, 시장 관련 포함
                                    if (
                                        name.includes("로컬푸드") ||
                                        name.includes("직매장") ||
                                        name.includes("농산물") ||
                                        name.includes("농협") ||
                                        name.includes("하나로") ||
                                        name.includes("장터") ||
                                        name.includes("농민") ||
                                        name.includes("농부") ||
                                        name.includes("친환경")
                                    ) {
                                        return true
                                    }
                                    return false
                                })

                                // 검색 결과를 매장 데이터로 변환
                                const storeData = filteredData.map((place, index) => ({
                                    id: `${keyword}-${place.id}-${index}`,
                                    name: place.place_name,
                                    type: getStoreType(place.place_name, place.category_name),
                                    address: place.address_name,
                                    roadAddress: place.road_address_name,
                                    distance: calculateDistance(
                                        kakaoMap.getCenter().getLat(),
                                        kakaoMap.getCenter().getLng(),
                                        place.y,
                                        place.x,
                                    ),
                                    phone: place.phone || "전화번호 없음",
                                    hours: "영업시간 정보 없음",
                                    lat: Number.parseFloat(place.y),
                                    lng: Number.parseFloat(place.x),
                                    placeUrl: place.place_url,
                                    categoryName: place.category_name,
                                    jibunAddress: place.address_name,
                                    zipcode: place.id.slice(0, 5),
                                }))

                                // 중복 제거 (같은 장소 ID로 필터링)
                                const uniqueStores = storeData.filter(
                                    (store) =>
                                        !allStores.some(
                                            (existingStore) => existingStore.lat === store.lat && existingStore.lng === store.lng,
                                        ),
                                )

                                allStores.push(...uniqueStores)

                                // 마커와 커스텀 오버레이 생성
                                uniqueStores.forEach((store) => {
                                    const position = new window.kakao.maps.LatLng(store.lat, store.lng)

                                    // 마커 이미지 설정
                                    const markerImageSrc = getMarkerImage(store.type)
                                    const imageSize = new window.kakao.maps.Size(24, 35)
                                    const markerImage = new window.kakao.maps.MarkerImage(markerImageSrc, imageSize)

                                    const marker = new window.kakao.maps.Marker({
                                        position: position,
                                        map: kakaoMap,
                                        image: markerImage,
                                    })

                                    // 커스텀 오버레이 생성 (매장명 표시용)
                                    const content = document.createElement("div")
                                    content.className = "custom-overlay"
                                    content.innerHTML = `
                    <div style="background: white; padding: 5px 10px; border: 1px solid #ccc; border-radius: 2px; font-size: 12px; white-space: nowrap; text-align: center;">
                      ${store.name}
                    </div>
                  `

                                    const customOverlay = new window.kakao.maps.CustomOverlay({
                                        position: position,
                                        content: content,
                                        yAnchor: 2.2, // 마커 위에 위치하도록 조정
                                        zIndex: 1,
                                        map: null, // 처음에는 표시하지 않음
                                    })

                                    // 마커 호버 이벤트
                                    window.kakao.maps.event.addListener(marker, "mouseover", () => {
                                        // 다른 오버레이 모두 숨기기
                                        newOverlays.forEach((overlay) => overlay.setMap(null))
                                        customOverlay.setMap(kakaoMap)
                                    })

                                    window.kakao.maps.event.addListener(marker, "mouseout", () => {
                                        customOverlay.setMap(null)
                                    })

                                    // 마커 클릭 이벤트 (상세 정보 표시) - 개선된 버전
                                    window.kakao.maps.event.addListener(marker, "click", (e) => {
                                        // 이벤트 전파 중단
                                        if (e) {
                                            e.preventDefault && e.preventDefault()
                                            e.stopPropagation && e.stopPropagation()
                                        }

                                        // 기존 인포윈도우 닫기
                                        if (window.currentInfoWindow) {
                                            window.currentInfoWindow.setMap(null)
                                        }
                                        if (infoWindow) {
                                            infoWindow.setMap(null)
                                        }

                                        // 상세 정보 인포윈도우 생성 - 카카오맵 스타일로 변경
                                        const infoContent = document.createElement("div")
                                        infoContent.className = "store-info-window"

                                        // 팝업 내부 클릭 시 이벤트 전파 중단
                                        infoContent.addEventListener("click", (e) => {
                                            e.stopPropagation()
                                        })

                                        // 팝업 외부 클릭 감지를 위한 오버레이 배경
                                        infoContent.addEventListener("mousedown", (e) => {
                                            e.stopPropagation()
                                        })

                                        infoContent.innerHTML = `
                      <div style="position:relative; width:350px; max-width:90vw; background:white; border-radius:5px; padding:0; box-shadow:0 2px 6px rgba(0,0,0,0.3);">
                        <div style="padding:15px 20px; border-bottom:1px solid #eee;">
                          <h3 style="margin:0; font-size:16px; font-weight:bold; color:#333; overflow:visible; white-space:normal; word-break:keep-all; line-height:1.5;">
                            ${store.name}
                          </h3>
                        </div>
                        <div style="padding:15px 20px;">
                          <p style="margin:8px 0; font-size:14px; color:#333; overflow:visible; white-space:normal; word-break:keep-all; line-height:1.5;">${store.roadAddress || store.address}</p>
                          <p style="margin:8px 0; font-size:14px; color:#333; overflow:visible; white-space:normal; word-break:keep-all; line-height:1.5;">(우) ${store.zipcode} (지번) ${store.jibunAddress}</p>
                          <p style="margin:8px 0; font-size:14px; color:#333; overflow:visible; white-space:normal; word-break:keep-all; line-height:1.5;">${store.phone}</p>
                        </div>
                        <div style="padding:10px 20px; border-top:1px solid #eee;">
                          <a href="${store.placeUrl || "#"}" target="_blank" rel="noopener noreferrer" style="color:#4d94ff; text-decoration:none; font-size:14px; display:inline-block;" onclick="event.stopPropagation();">상세보기</a>
                        </div>
                        <button onclick="window.closeInfoWindow()" style="position:absolute; top:10px; right:10px; background:none; border:none; cursor:pointer; font-size:20px; color:#999;">×</button>
                      </div>
                    `

                                        const newInfoWindow = new window.kakao.maps.CustomOverlay({
                                            position: position,
                                            content: infoContent,
                                            map: kakaoMap, // or map for searchByKeyword function
                                            yAnchor: 1.15,
                                            zIndex: 10,
                                        })

                                        // 전역 참조 저장
                                        window.currentInfoWindow = newInfoWindow
                                        setInfoWindow(newInfoWindow)
                                        setSelectedStore(store)

                                        // 지도 중심 이동 및 줌 조정
                                        kakaoMap.setCenter(position)
                                        if (kakaoMap.getLevel() > 3) {
                                            kakaoMap.setLevel(3)
                                        }
                                    })

                                    newMarkers.push(marker)
                                    newOverlays.push(customOverlay)
                                })
                            }
                            resolve()
                        },
                        searchOptions,
                    )
                })
            }

            // 거리순으로 정렬
            allStores.sort((a, b) => {
                const distanceA = Number.parseFloat(a.distance.replace(/[km]/g, ""))
                const distanceB = Number.parseFloat(b.distance.replace(/[km]/g, ""))
                return distanceA - distanceB
            })

            setStores(allStores)
            setMarkers(newMarkers)
            setCustomOverlays(newOverlays)
        } catch (error) {
            console.error("매장 검색 중 오류 발생:", error)
        } finally {
            setLoading(false)
        }
    }

    // 주소 검색 함수 (새로 추가)
    const searchByAddress = async (address) => {
        if (!address.trim() || !map) return

        setLoading(true)
        setSearchType("address")

        // 기존 주소 마커 제거
        if (addressMarker) {
            addressMarker.setMap(null)
        }

        // 주소-좌표 변환 객체 생성
        const geocoder = new window.kakao.maps.services.Geocoder()

        // 주소로 좌표 검색
        geocoder.addressSearch(address, (result, status) => {
            if (status === window.kakao.maps.services.Status.OK) {
                const coords = new window.kakao.maps.LatLng(result[0].y, result[0].x)

                // 주소 위치에 마커 표시
                const marker = new window.kakao.maps.Marker({
                    map: map,
                    position: coords,
                    image: new window.kakao.maps.MarkerImage(
                        "https://t1.daumcdn.net/localimg/localimages/07/mapapidoc/marker_red.png",
                        new window.kakao.maps.Size(35, 35),
                    ),
                })
                setAddressMarker(marker)

                // 인포윈도우로 주소 정보 표시
                const infoContent = document.createElement("div")
                infoContent.className = "address-info-window"
                infoContent.innerHTML = `
          <div style="padding:5px; font-size:12px; text-align:center; background:white; border-radius:3px; border:1px solid #ccc;">
            ${result[0].address_name}
          </div>
        `

                const infoWindow = new window.kakao.maps.CustomOverlay({
                    content: infoContent,
                    map: map,
                    position: coords,
                    yAnchor: 2.2,
                    zIndex: 2,
                })

                // 3초 후에 인포윈도우와 마커 자동 제거
                setTimeout(() => {
                    infoWindow.setMap(null)
                    marker.setMap(null)
                    setAddressMarker(null)
                }, 3000)

                // 지도 중심을 검색된 주소로 이동
                map.setCenter(coords)
                map.setLevel(5) // 적절한 줌 레벨 설정

                // 주소 주변 로컬푸드 매장 검색
                searchStoresAroundLocation(coords)
            } else {
                alert("주소를 찾을 수 없습니다. 다시 시도해주세요.")
                setLoading(false)
            }
        })
    }

    // 특정 위치 주변의 매장 검색 (새로 추가)
    const searchStoresAroundLocation = async (location) => {
        if (!window.kakao || !window.kakao.maps || !window.kakao.maps.services) {
            console.error("카카오맵 서비스가 로드되지 않았습니다.")
            return
        }

        const ps = new window.kakao.maps.services.Places()
        const allStores = []

        // 기존 마커와 커스텀 오버레이 제거 (주소 마커는 유지)
        markers.forEach((marker) => marker.setMap(null))
        customOverlays.forEach((overlay) => overlay.setMap(null))
        if (infoWindow) {
            infoWindow.setMap(null)
            setInfoWindow(null)
        }
        const newMarkers = []
        const newOverlays = []

        try {
            // 각 키워드별로 검색 실행
            for (const keyword of defaultSearchKeywords) {
                await new Promise((resolve) => {
                    const searchOptions = {
                        location: location, // 검색 중심 위치
                        radius: 10000, // 10km 반경 내 검색
                        size: 15, // 검색 결과 개수
                    }

                    ps.keywordSearch(
                        keyword,
                        (data, status) => {
                            if (status === window.kakao.maps.services.Status.OK) {
                                // 하나로마트 제외 필터링
                                const filteredData = data.filter(
                                    (place) => !place.place_name.includes("하나로마트") && !place.place_name.includes("하나로 마트"),
                                )

                                // 검색 결과를 매장 데이터로 변환
                                const storeData = filteredData.map((place, index) => ({
                                    id: `${keyword}-${place.id}-${index}`,
                                    name: place.place_name,
                                    type: getStoreType(place.place_name, place.category_name),
                                    address: place.address_name,
                                    roadAddress: place.road_address_name,
                                    distance: calculateDistance(location.getLat(), location.getLng(), place.y, place.x),
                                    phone: place.phone || "전화번호 없음",
                                    hours: "영업시간 정보 없음",
                                    lat: Number.parseFloat(place.y),
                                    lng: Number.parseFloat(place.x),
                                    placeUrl: place.place_url,
                                    categoryName: place.category_name,
                                    jibunAddress: place.address_name,
                                    zipcode: place.id.slice(0, 5),
                                }))

                                // 중복 제거 (같은 장소 ID로 필터링)
                                const uniqueStores = storeData.filter(
                                    (store) =>
                                        !allStores.some(
                                            (existingStore) => existingStore.lat === store.lat && existingStore.lng === store.lng,
                                        ),
                                )

                                allStores.push(...uniqueStores)

                                // 마커와 커스텀 오버레이 생성
                                uniqueStores.forEach((store) => {
                                    const position = new window.kakao.maps.LatLng(store.lat, store.lng)

                                    // 마커 이미지 설정
                                    const markerImageSrc = getMarkerImage(store.type)
                                    const imageSize = new window.kakao.maps.Size(24, 35)
                                    const markerImage = new window.kakao.maps.MarkerImage(markerImageSrc, imageSize)

                                    const marker = new window.kakao.maps.Marker({
                                        position: position,
                                        map: map,
                                        image: markerImage,
                                    })

                                    // 커스텀 오버레이 생성 (매장명 표시용)
                                    const content = document.createElement("div")
                                    content.className = "custom-overlay"
                                    content.innerHTML = `
                    <div style="background: white; padding: 5px 10px; border: 1px solid #ccc; border-radius: 2px; font-size: 12px; white-space: nowrap; text-align: center;">
                      ${store.name}
                    </div>
                  `

                                    const customOverlay = new window.kakao.maps.CustomOverlay({
                                        position: position,
                                        content: content,
                                        yAnchor: 2.2, // 마커 위에 위치하도록 조정
                                        zIndex: 1,
                                        map: null, // 처음에는 표시하지 않음
                                    })

                                    // 마커 호버 이벤트
                                    window.kakao.maps.event.addListener(marker, "mouseover", () => {
                                        // 다른 오버레이 모두 숨기기
                                        newOverlays.forEach((overlay) => overlay.setMap(null))
                                        customOverlay.setMap(map)
                                    })

                                    window.kakao.maps.event.addListener(marker, "mouseout", () => {
                                        customOverlay.setMap(null)
                                    })

                                    // 마커 클릭 이벤트 (상세 정보 표시) - 개선된 버전
                                    window.kakao.maps.event.addListener(marker, "click", (e) => {
                                        // 이벤트 전파 중단
                                        if (e) {
                                            e.preventDefault && e.preventDefault()
                                            e.stopPropagation && e.stopPropagation()
                                        }

                                        // 기존 인포윈도우 닫기
                                        if (window.currentInfoWindow) {
                                            window.currentInfoWindow.setMap(null)
                                        }
                                        if (infoWindow) {
                                            infoWindow.setMap(null)
                                        }

                                        // 상세 정보 인포윈도우 생성 - 카카오맵 스타일로 변경
                                        const infoContent = document.createElement("div")
                                        infoContent.className = "store-info-window"

                                        // 팝업 내부 클릭 시 이벤트 전파 중단
                                        infoContent.addEventListener("click", (e) => {
                                            e.stopPropagation()
                                        })

                                        // 팝업 외부 클릭 감지를 위한 오버레이 배경
                                        infoContent.addEventListener("mousedown", (e) => {
                                            e.stopPropagation()
                                        })

                                        infoContent.innerHTML = `
                      <div style="position:relative; width:350px; max-width:90vw; background:white; border-radius:5px; padding:0; box-shadow:0 2px 6px rgba(0,0,0,0.3);">
                        <div style="padding:15px 20px; border-bottom:1px solid #eee;">
                          <h3 style="margin:0; font-size:16px; font-weight:bold; color:#333; overflow:visible; white-space:normal; word-break:keep-all; line-height:1.5;">
                            ${store.name}
                          </h3>
                        </div>
                        <div style="padding:15px 20px;">
                          <p style="margin:8px 0; font-size:14px; color:#333; overflow:visible; white-space:normal; word-break:keep-all; line-height:1.5;">${store.roadAddress || store.address}</p>
                          <p style="margin:8px 0; font-size:14px; color:#333; overflow:visible; white-space:normal; word-break:keep-all; line-height:1.5;">(우) ${store.zipcode} (지번) ${store.jibunAddress}</p>
                          <p style="margin:8px 0; font-size:14px; color:#333; overflow:visible; white-space:normal; word-break:keep-all; line-height:1.5;">${store.phone}</p>
                        </div>
                        <div style="padding:10px 20px; border-top:1px solid #eee;">
                          <a href="${store.placeUrl || "#"}" target="_blank" rel="noopener noreferrer" style="color:#4d94ff; text-decoration:none; font-size:14px; display:inline-block;" onclick="event.stopPropagation();">상세보기</a>
                        </div>
                        <button onclick="window.closeInfoWindow()" style="position:absolute; top:10px; right:10px; background:none; border:none; cursor:pointer; font-size:20px; color:#999;">×</button>
                      </div>
                    `

                                        const newInfoWindow = new window.kakao.maps.CustomOverlay({
                                            position: position,
                                            content: infoContent,
                                            map: map,
                                            yAnchor: 1.15,
                                            zIndex: 10,
                                        })

                                        // 전역 참조 저장
                                        window.currentInfoWindow = newInfoWindow
                                        setInfoWindow(newInfoWindow)
                                        setSelectedStore(store)

                                        // 지도 중심 이동 및 줌 조정
                                        map.setCenter(position)
                                        if (map.getLevel() > 3) {
                                            map.setLevel(3)
                                        }
                                    })

                                    newMarkers.push(marker)
                                    newOverlays.push(customOverlay)
                                })
                            }
                            resolve()
                        },
                        searchOptions,
                    )
                })
            }

            // 거리순으로 정렬
            allStores.sort((a, b) => {
                const distanceA = Number.parseFloat(a.distance.replace(/[km]/g, ""))
                const distanceB = Number.parseFloat(b.distance.replace(/[km]/g, ""))
                return distanceA - distanceB
            })

            setStores(allStores)
            setMarkers(newMarkers)
            setCustomOverlays(newOverlays)
        } catch (error) {
            console.error("매장 검색 중 오류 발생:", error)
        } finally {
            setLoading(false)
        }
    }

    // 마커 이미지 설정
    const getMarkerImage = (storeType) => {
        // 기본 카카오맵 마커 이미지 사용
        return "https://t1.daumcdn.net/localimg/localimages/07/mapapidoc/markerStar.png"
    }

    // 매장 타입 결정 (하나로마트 제외)
    const getStoreType = (placeName, categoryName) => {
        if (placeName.includes("로컬푸드") && placeName.includes("직매장")) return "로컬푸드 직매장"
        if (placeName.includes("로컬푸드코너")) return "로컬푸드코너"
        if (placeName.includes("로컬푸드")) return "로컬푸드"
        if (placeName.includes("농협") && placeName.includes("직매장")) return "농협 직매장"
        if (placeName.includes("농협")) return "농협매장"
        return "기타"
    }

    // 거리 계산
    const calculateDistance = (lat1, lng1, lat2, lng2) => {
        const R = 6371
        const dLat = (lat2 - lat1) * (Math.PI / 180)
        const dLng = (lng2 - lng1) * (Math.PI / 180)
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLng / 2) * Math.sin(dLng / 2)
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
        const distance = R * c
        return distance < 1 ? `${Math.round(distance * 1000)}` : `${distance.toFixed(1)}km`
    }

    // 지도 줌 인/아웃 함수
    const handleZoomIn = () => {
        if (map) {
            const currentLevel = map.getLevel()
            if (currentLevel > 1) {
                map.setLevel(currentLevel - 1)
            }
        }
    }

    const handleZoomOut = () => {
        if (map) {
            const currentLevel = map.getLevel()
            if (currentLevel < 11) {
                map.setLevel(currentLevel + 1)
            }
        }
    }

    // 검색 입력 처리 (주소만 검색, 키워드는 기본 로컬푸드 키워드만 사용)
    const handleSearchSubmit = (e) => {
        e.preventDefault()
        if (!searchKeyword.trim() || !map) return

        // 주소인지 판단 (간단한 휴리스틱)
        const isAddress = /[동|로|길|읍|면|구|시|군|도|동리|번지]/.test(searchKeyword)

        if (isAddress) {
            // 주소로 검색
            searchByAddress(searchKeyword)
        } else {
            // 키워드 입력 시에도 현재 지도 영역에서 로컬푸드 매장만 검색
            alert("주소를 입력해주세요. 로컬푸드 매장은 자동으로 검색됩니다.")
            setSearchKeyword("")
            searchStoresInCurrentView(map)
        }
    }

    const handleSearchClear = () => {
        setSearchKeyword("")
        // 주소 마커 제거
        if (addressMarker) {
            addressMarker.setMap(null)
            setAddressMarker(null)
        }
        setSearchType("keyword")
        if (map) {
            searchStoresInCurrentView(map)
        }
    }

    // 사이드바 토글 시 지도 크기 조정
    useEffect(() => {
        if (map) {
            setTimeout(() => {
                map.relayout()
            }, 300)
        }
    }, [sidebarOpen, map])

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen)
    }

    const handleStoreClick = (store) => {
        setSelectedStore(store)
        if (map) {
            const position = new window.kakao.maps.LatLng(store.lat, store.lng)
            map.setCenter(position)
            map.setLevel(3)
        }
    }

    // 전역 함수로 닫기 기능 개선
    window.closeInfoWindow = () => {
        if (window.currentInfoWindow) {
            window.currentInfoWindow.setMap(null)
            window.currentInfoWindow = null
        }
        if (infoWindow) {
            infoWindow.setMap(null)
            setInfoWindow(null)
        }
        setSelectedStore(null)
    }

    // 컴포넌트 언마운트 시 정리
    useEffect(() => {
        return () => {
            if (window.currentInfoWindow) {
                window.currentInfoWindow.setMap(null)
                window.currentInfoWindow = null
            }
            window.closeInfoWindow = null
        }
    }, [])

    return (
        <>
            <Header />
            <div className="map-container-with-sidebar">
                {/* 사이드바 */}
                <div className={`map-sidebar ${sidebarOpen ? "open" : "closed"}`}>
                    <div className="sidebar-header">
                        <form onSubmit={handleSearchSubmit} className="search-container">
                            <input
                                type="text"
                                placeholder="주소를 입력하세요 (예: 서울시 강남구 역삼동)"
                                className="search-input"
                                value={searchKeyword}
                                onChange={(e) => setSearchKeyword(e.target.value)}
                            />
                            {searchKeyword ? (
                                <button type="button" className="search-clear-btn" onClick={handleSearchClear}>
                                    ×
                                </button>
                            ) : null}
                        </form>

                        {/* 지역별 검색 */}
                        <div className="region-search-container">
                            <div className="region-search-label">지역별 검색</div>
                            <div className="region-dropdowns">
                                <div className="dropdown-container">
                                    <select
                                        className="region-select"
                                        value={selectedCity}
                                        onChange={(e) => handleCityChange(e.target.value)}
                                    >
                                        <option value="">시/도 선택</option>
                                        {Object.keys(regionData).map((city) => (
                                            <option key={city} value={city}>
                                                {city}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="dropdown-container">
                                    <select
                                        className="region-select"
                                        value={selectedDistrict}
                                        onChange={(e) => handleDistrictChange(e.target.value)}
                                        disabled={!selectedCity}
                                    >
                                        <option value="">구/군 선택</option>
                                        {selectedCity &&
                                            regionData[selectedCity].map((district) => (
                                                <option key={district} value={district}>
                                                    {district}
                                                </option>
                                            ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="search-info">
                            {loading ? (
                                <p>로컬푸드 매장 검색 중...</p>
                            ) : (
                                <div>
                                    <p>
                                        {searchType === "address"
                                            ? selectedCity && selectedDistrict
                                                ? `${selectedCity} ${selectedDistrict} 지역의 ${stores.length}개 로컬푸드 매장을 찾았습니다.`
                                                : `검색한 주소 주변 ${stores.length}개의 로컬푸드 매장을 찾았습니다.`
                                            : searchType === "nationwide"
                                                ? `전국 ${stores.length}개의 로컬푸드 매장을 찾았습니다.`
                                                : `현재 지도 영역에서 ${stores.length}개의 로컬푸드 매장을 찾았습니다.`}
                                    </p>
                                    <button className="refresh-btn" onClick={() => map && searchStoresInCurrentView(map)}>
                                        🔄 현재 위치에서 다시 검색
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="store-list">
                        {loading ? (
                            <div className="loading-container">
                                <p>로컬푸드 매장을 검색하고 있습니다...</p>
                            </div>
                        ) : (
                            stores.map((store) => (
                                <div
                                    key={store.id}
                                    className={`store-item ${selectedStore?.id === store.id ? "selected" : ""}`}
                                    onClick={() => handleStoreClick(store)}
                                >
                                    <div className="store-info">
                                        <h3 className="store-name">{store.name}</h3>
                                        <p className="store-type">{store.type}</p>
                                        <p className="store-address">{store.roadAddress || store.address}</p>
                                        {store.phone !== "전화번호 없음" && <p className="store-phone">{store.phone}</p>}
                                        <div className="store-actions">
                                            {store.placeUrl && (
                                                <button
                                                    className="action-btn"
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        window.open(store.placeUrl, "_blank")
                                                    }}
                                                >
                                                    상세정보
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                    <div className="store-image">
                                        <div className="store-category">{store.type}</div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {!loading && stores.length > 0 && (
                        <div className="sidebar-footer">
                            <p className="search-keywords">
                                {selectedCity && selectedDistrict
                                    ? selectedCity === "전국" && selectedDistrict === "전체"
                                        ? "전국 로컬푸드 매장"
                                        : `${selectedCity} ${selectedDistrict} 지역 로컬푸드 매장`
                                    : searchKeyword && searchType === "address"
                                        ? `"${searchKeyword}" 주변 로컬푸드 매장`
                                        : "로컬푸드 전용 검색: 농협 로컬푸드, 로컬푸드 직매장, 로컬푸드코너"}
                            </p>
                        </div>
                    )}
                </div>

                {/* 사이드바 토글 버튼 */}
                <button className="sidebar-toggle" onClick={toggleSidebar}>
                    {sidebarOpen ? "◀" : "▶"}
                </button>

                {/* 지도 */}
                <main className="map-main-content">
                    <div id="map" ref={mapContainer}></div>

                    {/* 지도 줌 컨트롤 */}
                    <div className="map-zoom-controls">
                        <button className="zoom-btn zoom-in" onClick={handleZoomIn} title="확대">
                            +
                        </button>
                        <button className="zoom-btn zoom-out" onClick={handleZoomOut} title="축소">
                            −
                        </button>
                    </div>
                </main>
            </div>
        </>
    )
}

export default Market
