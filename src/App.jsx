import React, { useState } from 'react';
import {
  MapPin,
  Navigation,
  Landmark,
  Building2,
  Map as MapIcon,
  Maximize2,
  ExternalLink,
  Globe,
  LayoutDashboard,
  CheckCircle2,
  RotateCcw,
  Camera,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  X,
  Eye,
} from 'lucide-react';

export default function App() {
  const [activeLocation, setActiveLocation] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Danh sách các điểm mốc quan trọng với tọa độ và URL Google Maps vệ tinh cập nhật
  const locations = [
    {
      id: 1,
      name: "UBND Phường Bình Phước",
      type: "Hành chính",
      coordinate: "11.5349826, 106.8766342",
      plusCode: "GVMG+XM",
      address: "Đường 6/1, Khu phố Phú Tân, Phường Bình Phước, Đồng Nai",
      description:
        "Trụ sở hành chính tập trung của phường Bình Phước mới. Đây là trung tâm điều hành chính trị, kinh tế và xã hội của địa phương, tọa lạc tại vị trí trung tâm giúp người dân từ các khu vực sáp nhập dễ dàng tiếp cận các dịch vụ công.",
      icon: <Building2 className="text-blue-600" size={20} />,
      color: "#2563eb",
      googleMapUrl:
        "https://maps.google.com/maps?q=11.5349826,106.8766342&t=k&z=17&ie=UTF8&iwloc=&output=embed",
    },
    {
      id: 2,
      name: "Tượng đài Chiến thắng Đồng Xoài",
      type: "Di tích Lịch sử",
      coordinate: "11.5373419, 106.8934548",
      plusCode: "GVPV+W9",
      address: "Quốc lộ 14, Phường Bình Phước, Đồng Nai",
      description:
        "Công trình lịch sử tiêu biểu ghi dấu chiến thắng Đồng Xoài oanh liệt năm 1965. Tượng đài là biểu tượng tự hào về truyền thống đấu tranh kiên cường, bất khuất của quân và dân địa phương.",
      icon: <Landmark className="text-red-600" size={20} />,
      color: "#dc2626",
      googleMapUrl:
        "https://maps.google.com/maps?q=11.5373419,106.8934548&t=k&z=17&ie=UTF8&iwloc=&output=embed",
    },
    {
      id: 3,
      name: "Chợ Đồng Xoài",
      type: "Thương mại / Dịch vụ",
      coordinate: "11.5373419, 106.8934548",
      plusCode: "GVPV+W9",
      address: "Đường Phú Riềng Đỏ, Phường Bình Phước, Đồng Nai",
      description:
        "Trung tâm giao thương, mua bán sầm uất bậc nhất tại khu vực Đồng Xoài - Phường Bình Phước. Chợ cung cấp đa dạng các mặt hàng nông sản, đặc sản địa phương và nhu yếu phẩm phục vụ đời sống nhân dân.",
      icon: <Landmark className="text-orange-600" size={20} />,
      color: "#ea580c",
      googleMapUrl:
        "https://maps.google.com/maps?q=11.5373419,106.8934548&t=k&z=17&ie=UTF8&iwloc=&output=embed",
    },
  ];

  // Hàm tạo danh sách hình ảnh đa góc nhìn lấy trực tiếp từ Google Maps (Street View 360° & Vệ tinh cận cảnh)
  const getLocationGoogleMedia = (loc) => {
    const cleanCoords = loc.coordinate.replace(/\s+/g, '');
    return [
      {
        id: `${loc.id}-1`,
        title: `Mặt tiền chính diện - ${loc.name}`,
        source: "Google Street View 360° • Góc nhìn 15°",
        badge: "Ảnh thực tế 360°",
        embedUrl: `https://maps.google.com/maps?layer=c&cbll=${cleanCoords}&cbp=12,15,,0,0&output=svembed`,
        externalUrl: `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${cleanCoords}&heading=15`,
        locationName: loc.name,
        coordinate: loc.coordinate,
      },
      {
        id: `${loc.id}-2`,
        title: `Không gian tuyến đường - ${loc.name}`,
        source: "Google Street View 360° • Góc nhìn 135°",
        badge: "Ảnh thực tế 360°",
        embedUrl: `https://maps.google.com/maps?layer=c&cbll=${cleanCoords}&cbp=12,135,,0,0&output=svembed`,
        externalUrl: `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${cleanCoords}&heading=135`,
        locationName: loc.name,
        coordinate: loc.coordinate,
      },
      {
        id: `${loc.id}-3`,
        title: `Toàn cảnh khu vực đối diện - ${loc.name}`,
        source: "Google Street View 360° • Góc nhìn 255°",
        badge: "Ảnh thực tế 360°",
        embedUrl: `https://maps.google.com/maps?layer=c&cbll=${cleanCoords}&cbp=12,255,,0,0&output=svembed`,
        externalUrl: `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${cleanCoords}&heading=255`,
        locationName: loc.name,
        coordinate: loc.coordinate,
      },
      {
        id: `${loc.id}-4`,
        title: `Ảnh vệ tinh cận cảnh công trình - ${loc.name}`,
        source: "Google Maps Satellite • Zoom 19x",
        badge: "Ảnh vệ tinh chi tiết",
        embedUrl: `https://maps.google.com/maps?q=${cleanCoords}&t=k&z=19&ie=UTF8&iwloc=&output=embed`,
        externalUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          loc.name + ' ' + cleanCoords
        )}`,
        locationName: loc.name,
        coordinate: loc.coordinate,
      },
    ];
  };

  // Danh sách hình ảnh hiển thị trên bảng (theo địa điểm đang chọn hoặc tổng hợp 3 điểm mốc toàn phường)
  const displayedMedia = activeLocation
    ? getLocationGoogleMedia(activeLocation)
    : locations.map((loc) => ({
        id: `overview-${loc.id}`,
        title: loc.name,
        source: `${loc.type} • Google Street View 360°`,
        badge: "Google Maps 360°",
        embedUrl: `https://maps.google.com/maps?layer=c&cbll=${loc.coordinate.replace(
          /\s+/g,
          ''
        )}&cbp=12,25,,0,0&output=svembed`,
        externalUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          loc.name + ' ' + loc.coordinate
        )}`,
        locationName: loc.name,
        coordinate: loc.coordinate,
        locationObj: loc,
      }));

  // Bản đồ tổng quan phường chế độ vệ tinh
  const defaultCommuneMap =
    "https://maps.google.com/maps?q=11.5361,106.8850&t=k&z=14&ie=UTF8&iwloc=&output=embed";

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-700 p-2.5 rounded-xl text-white shadow-lg shadow-emerald-200">
              <MapIcon size={24} />
            </div>
            <div>
              <h1 className="font-black tracking-tight text-slate-800 uppercase leading-none text-center md:text-left text-[1.2rem] md:text-[1.5rem]">
                BẢN ĐỒ SỐ PHƯỜNG BÌNH PHƯỚC
              </h1>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-1.5 flex items-center justify-center md:justify-start gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                Dữ liệu Số hóa Giai đoạn 2025 - 2030
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 justify-center">
            <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full border border-emerald-100 flex items-center gap-2 text-sm font-black shadow-sm">
              <Globe size={16} />
              Hệ thống 2026
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto w-full p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">
        {/* Cột trái: Điểm mốc & Thông số */}
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden transition-all hover:shadow-2xl">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-2 font-black text-slate-700 uppercase text-xs tracking-wider">
              <Landmark size={20} className="text-orange-500" />
              Điểm mốc quan trọng (Chọn xem bản đồ)
            </div>
            <div className="p-4 space-y-3">
              {locations.map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => setActiveLocation(loc)}
                  className={`w-full text-left p-4 rounded-2xl transition-all flex items-center gap-4 border-2 ${
                    activeLocation?.id === loc.id
                      ? "bg-emerald-700 border-emerald-600 shadow-xl scale-[1.03] ring-4 ring-emerald-100"
                      : "bg-white border-slate-100 hover:border-emerald-200 hover:bg-slate-50 shadow-sm"
                  }`}
                >
                  <div
                    className={`p-3 rounded-xl transition-colors ${
                      activeLocation?.id === loc.id
                        ? "bg-white/20 text-white"
                        : "bg-slate-100"
                    }`}
                  >
                    {React.cloneElement(loc.icon, {
                      size: 20,
                      className:
                        activeLocation?.id === loc.id
                          ? "text-white"
                          : loc.icon.props.className,
                    })}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p
                      className={`text-sm font-black uppercase tracking-tighter leading-tight truncate ${
                        activeLocation?.id === loc.id
                          ? "text-white"
                          : "text-slate-800"
                      }`}
                    >
                      {loc.name}
                    </p>
                    <p
                      className={`text-[10px] font-bold ${
                        activeLocation?.id === loc.id
                          ? "text-emerald-100"
                          : "text-slate-400"
                      }`}
                    >
                      {loc.type}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Thông số nhanh */}
          <section className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden relative group transition-all hover:shadow-2xl">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none transition-transform group-hover:scale-110 text-emerald-900">
              <LayoutDashboard size={80} />
            </div>
            <div className="bg-[#1e3a3a] px-6 py-4 flex items-center gap-2 font-black text-white uppercase text-xs tracking-wider">
              <LayoutDashboard size={18} className="text-emerald-400" />
              Thông số Hành chính Phường mới
            </div>
            <div className="p-6 space-y-5">
              <div className="flex items-center gap-4">
                <div className="text-emerald-600 bg-emerald-50 w-12 h-12 rounded-xl flex items-center justify-center font-black text-sm border border-emerald-100 shadow-sm">
                  86.38
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                    Diện tích tự nhiên
                  </p>
                  <p className="text-sm font-bold text-slate-800 uppercase">
                    Km2
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 border-t pt-5 border-slate-100">
                <div className="text-blue-600 bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center font-black text-sm border border-blue-100 shadow-sm">
                  115.4k
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                    Dân số (2025)
                  </p>
                  <p className="text-sm font-bold text-slate-800 uppercase">
                    Người dân
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Cột phải: Bản đồ tương tác vệ tinh & Chi tiết */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 p-3 relative overflow-hidden ring-1 ring-slate-100">
            <div className="bg-slate-50 px-6 py-4 mb-3 rounded-2xl flex items-center justify-between border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-100">
                  <Globe size={18} />
                </div>
                <div>
                  <h3 className="font-black text-slate-800 text-sm uppercase tracking-tight">
                    Bản đồ vệ tinh thời gian thực
                  </h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1">
                    <CheckCircle2 size={10} className="text-emerald-500" /> Google
                    Maps Satellite Mode
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {activeLocation && (
                  <button
                    onClick={() => setActiveLocation(null)}
                    className="flex items-center gap-2 text-[10px] font-black text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors border border-blue-100"
                  >
                    <RotateCcw size={12} /> XEM TOÀN PHƯỜNG
                  </button>
                )}
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_12px_rgba(16,185,129,0.5)]"></span>
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest hidden sm:inline">
                    Vị trí trực tiếp
                  </span>
                </div>
              </div>
            </div>

            {/* Khung bản đồ vệ tinh chính */}
            <div className="relative aspect-[16/10] bg-slate-200 rounded-[2rem] overflow-hidden border border-slate-100 shadow-inner group">
              <iframe
                src={activeLocation?.googleMapUrl || defaultCommuneMap}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Phuong Binh Phuoc Satellite"
                className="opacity-95 contrast-[1.1] saturate-[1.1] hover:contrast-125 transition-all duration-700"
              ></iframe>

              {/* Lớp phủ nhãn khi ở chế độ mặc định */}
              {!activeLocation && (
                <div className="absolute bottom-6 left-6 z-10 bg-black/60 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20 shadow-2xl pointer-events-none">
                  <p className="text-[11px] font-black text-white uppercase tracking-[0.15em] flex items-center gap-2">
                    <MapIcon size={16} className="text-emerald-400" /> Toàn cảnh
                    phường Bình Phước
                  </p>
                  <p className="text-[9px] text-slate-300 font-bold mt-1 uppercase italic">
                    Đồng Xoài - Đồng Nai (Chế độ vệ tinh)
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Bảng hiển thị hình ảnh liên quan đến vị trí từ Google Maps */}
          <section className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 p-5 md:p-6 relative overflow-hidden">
            <div className="bg-slate-50 px-5 py-4 mb-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-700 text-white rounded-xl shadow-lg shadow-emerald-100">
                  <Camera size={18} />
                </div>
                <div>
                  <h3 className="font-black text-slate-800 text-sm uppercase tracking-tight">
                    Bảng Hình Ảnh Thực Tế Từ Google Maps
                  </h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">
                    {activeLocation
                      ? `Đang hiển thị 4 góc nhìn tại: ${activeLocation.name}`
                      : "Hình ảnh thực tế 360° tại 3 điểm mốc trọng điểm Phường Bình Phước"}
                  </p>
                </div>
              </div>

              <a
                href={
                  activeLocation
                    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        activeLocation.name + ' ' + activeLocation.coordinate
                      )}`
                    : "https://www.google.com/maps/search/?api=1&query=Phường+Bình+Phước+Đồng+Xoài"
                }
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-emerald-700 text-emerald-700 hover:text-white border border-emerald-200 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all shadow-sm"
              >
                <ExternalLink size={13} /> Mở kho ảnh Google Maps
              </a>
            </div>

            <div
              className={`grid grid-cols-1 ${
                activeLocation ? 'md:grid-cols-2' : 'md:grid-cols-3'
              } gap-5`}
            >
              {displayedMedia.map((media, idx) => (
                <div
                  key={media.id}
                  className="group bg-slate-50 rounded-[1.75rem] border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all flex flex-col"
                >
                  {/* Khung hiển thị ảnh Google Street View / Vệ tinh */}
                  <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                    <iframe
                      src={media.embedUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={media.title}
                      className="w-full h-full object-cover"
                    ></iframe>

                    {/* Nhãn nguồn Google Maps */}
                    <div className="absolute top-3 left-3 z-10 bg-black/70 backdrop-blur-md text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider flex items-center gap-1.5 pointer-events-none border border-white/15">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      {media.badge}
                    </div>

                    {/* Nút phóng to xem ảnh đầy đủ */}
                    <button
                      onClick={() => setLightboxIndex(idx)}
                      className="absolute top-3 right-3 z-10 bg-white/95 hover:bg-emerald-700 text-slate-800 hover:text-white p-2 rounded-xl shadow-lg transition-all flex items-center gap-1.5 text-[10px] font-black uppercase"
                      title="Phóng to xem ảnh đầy đủ"
                    >
                      <ZoomIn size={14} />
                      <span className="hidden sm:inline">Xem đầy đủ</span>
                    </button>
                  </div>

                  {/* Thông tin chú thích ảnh */}
                  <div className="p-4 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <p className="text-xs font-black text-slate-800 uppercase tracking-tight line-clamp-1">
                        {media.title}
                      </p>
                      <p className="text-[10px] font-bold text-slate-400 mt-1 flex items-center gap-1">
                        <MapPin size={11} className="text-red-500 shrink-0" />
                        <span>{media.source}</span>
                      </p>
                    </div>

                    <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      {media.locationObj ? (
                        <button
                          onClick={() => setActiveLocation(media.locationObj)}
                          className="text-[10px] font-black text-emerald-700 hover:text-emerald-800 uppercase flex items-center gap-1"
                        >
                          <Eye size={12} /> Xem chi tiết điểm mốc
                        </button>
                      ) : (
                        <span className="text-[10px] font-bold text-slate-400">
                          GPS: {media.coordinate}
                        </span>
                      )}

                      <button
                        onClick={() => setLightboxIndex(idx)}
                        className="text-[10px] font-black text-blue-600 hover:underline uppercase flex items-center gap-1"
                      >
                        Toàn màn hình
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Card chi tiết địa điểm khi được chọn */}
          {activeLocation ? (
            <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border-t-8 border-emerald-700 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-10 opacity-[0.03] pointer-events-none rotate-12">
                {activeLocation.icon}
              </div>

              <div className="flex justify-between items-start mb-8 relative z-10">
                <div className="flex items-center gap-6">
                  <div className="p-5 bg-emerald-50 rounded-[1.5rem] border border-emerald-100 text-emerald-600 shadow-inner group transition-transform hover:rotate-3">
                    {activeLocation.icon}
                  </div>
                  <div>
                    <span className="bg-emerald-700 text-white text-[10px] font-black uppercase px-4 py-1.5 rounded-full tracking-widest shadow-lg shadow-emerald-200">
                      {activeLocation.type}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-black text-slate-800 mt-3 tracking-tighter uppercase leading-none">
                      {activeLocation.name}
                    </h3>
                  </div>
                </div>
                <button
                  onClick={() => setActiveLocation(null)}
                  className="p-3.5 hover:bg-slate-100 rounded-full text-slate-400 transition-all active:scale-90 shadow-sm border border-slate-50"
                  title="Đóng thông tin"
                >
                  <Maximize2 size={24} className="rotate-45" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                <div className="space-y-4">
                  {/* Tọa độ GPS */}
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${activeLocation.coordinate}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-5 bg-slate-50 p-5 rounded-[2rem] border border-slate-100 transition-all hover:bg-white hover:shadow-xl hover:border-emerald-100 group shadow-sm cursor-pointer"
                  >
                    <div className="bg-red-100 p-3 rounded-full text-red-500 group-hover:scale-110 transition-transform shadow-sm">
                      <MapPin size={22} />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">
                        Tọa độ GPS Vệ tinh
                      </p>
                      <p className="text-sm font-black text-slate-700">
                        {activeLocation.coordinate}
                      </p>
                    </div>
                  </a>

                  {/* Địa chỉ / Vị trí - Nhấn để dẫn đường */}
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${activeLocation.coordinate}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-5 bg-slate-50 p-5 rounded-[2rem] border border-slate-100 transition-all hover:bg-white hover:shadow-xl hover:border-blue-100 group shadow-sm cursor-pointer"
                    title="Nhấn để mở dẫn đường trên Google Maps"
                  >
                    <div className="bg-blue-100 p-3 rounded-full text-blue-500 group-hover:scale-110 transition-transform shadow-sm">
                      <Navigation size={22} />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">
                        Địa chỉ / Vị trí (Nhấn dẫn đường)
                      </p>
                      <p className="text-sm font-black text-slate-700 leading-snug">
                        {activeLocation.address}
                      </p>
                    </div>
                  </a>
                </div>

                <div className="text-sm text-slate-700 leading-relaxed bg-emerald-50/50 p-8 rounded-[2.5rem] border border-emerald-100 italic relative group hover:bg-white transition-colors duration-500 shadow-inner">
                  <span className="absolute -top-3 left-10 bg-white px-5 py-1 text-[10px] font-black text-emerald-700 uppercase border border-emerald-100 rounded-full shadow-lg">
                    Dữ liệu mô tả
                  </span>
                  <div className="font-semibold leading-relaxed relative">
                    <span className="text-3xl text-emerald-200 absolute -top-4 -left-4 font-serif">
                      “
                    </span>
                    {activeLocation.description}
                    <span className="text-3xl text-emerald-200 absolute -bottom-8 -right-2 font-serif">
                      ”
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex gap-4">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${activeLocation.coordinate}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 bg-slate-900 text-white font-black py-5 rounded-[1.5rem] hover:bg-emerald-700 transition-all flex items-center justify-center gap-4 shadow-2xl shadow-slate-300 uppercase tracking-[0.15em] text-xs active:scale-[0.98]"
                >
                  <ExternalLink size={20} /> MỞ GOOGLE MAPS DẪN ĐƯỜNG
                </a>
              </div>
            </div>
          ) : (
            <div className="bg-white border-2 border-dashed border-slate-200 p-16 md:p-20 rounded-[3.5rem] flex flex-col items-center justify-center text-slate-400 text-center shadow-inner relative overflow-hidden group hover:bg-slate-50 transition-colors">
              <div
                className="absolute inset-0 opacity-[0.02] pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(#10b981 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
              ></div>
              <div className="bg-slate-50 p-8 rounded-full shadow-inner mb-6 transition-transform group-hover:rotate-12">
                <Globe size={56} className="opacity-10 text-emerald-700" />
              </div>
              <p className="text-xs font-black uppercase tracking-[0.25em] text-slate-500">
                Trung tâm điều hành vệ tinh
              </p>
              <p className="text-[11px] font-bold mt-3 italic text-slate-400 max-w-sm leading-relaxed">
                Vui lòng nhấn chọn các <strong>Điểm mốc quan trọng</strong> ở
                cột bên trái để quan sát hình ảnh vệ tinh thực tế tại khu vực
                đó.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Modal Lightbox xem hình ảnh Google Maps đầy đủ toàn màn hình */}
      {lightboxIndex !== null && displayedMedia[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="bg-white rounded-[2rem] w-full max-w-6xl overflow-hidden shadow-2xl border border-slate-700 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Thanh tiêu đề Modal */}
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="bg-emerald-600 p-2 rounded-xl shrink-0">
                  <Camera size={18} />
                </div>
                <div className="truncate">
                  <h4 className="text-sm md:text-base font-black uppercase tracking-tight truncate">
                    {displayedMedia[lightboxIndex].title}
                  </h4>
                  <p className="text-[10px] text-slate-300 font-bold uppercase">
                    {displayedMedia[lightboxIndex].source} • Tọa độ:{' '}
                    {displayedMedia[lightboxIndex].coordinate}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="bg-white/10 px-3 py-1.5 rounded-full text-[11px] font-black">
                  {lightboxIndex + 1} / {displayedMedia.length}
                </span>
                <a
                  href={displayedMedia[lightboxIndex].externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                >
                  <ExternalLink size={14} />{' '}
                  <span className="hidden sm:inline">Google Maps gốc</span>
                </a>
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="p-2 bg-white/10 hover:bg-red-600 rounded-xl text-white transition-colors"
                  title="Đóng chế độ xem đầy đủ"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Khung ảnh / Street View lớn */}
            <div className="relative w-full h-[65vh] md:h-[72vh] bg-slate-950">
              <iframe
                src={displayedMedia[lightboxIndex].embedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={displayedMedia[lightboxIndex].title}
                className="w-full h-full"
              ></iframe>

              {/* Nút điều hướng Trước / Sau */}
              {displayedMedia.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setLightboxIndex(
                        (prev) =>
                          (prev - 1 + displayedMedia.length) %
                          displayedMedia.length
                      )
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-emerald-700 text-white p-3.5 rounded-full shadow-2xl border border-white/20 transition-all"
                    title="Ảnh trước"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={() =>
                      setLightboxIndex(
                        (prev) => (prev + 1) % displayedMedia.length
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-emerald-700 text-white p-3.5 rounded-full shadow-2xl border border-white/20 transition-all"
                    title="Ảnh tiếp theo"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <footer className="max-w-7xl mx-auto w-full p-12 border-t border-slate-200 mt-12 bg-white rounded-t-[3.5rem] shadow-2xl text-center">
        <p className="text-xs font-black text-slate-800 uppercase tracking-[0.25em]">
          Hệ thống quản lý dữ liệu hành chính & quy hoạch vệ tinh Phường Bình
          Phước
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 mt-6 text-[9px] font-black text-slate-400 uppercase tracking-widest">
          <div className="flex items-center gap-2 hover:text-emerald-700 transition-colors cursor-pointer">
            <CheckCircle2 size={12} /> Dữ liệu đã số hóa
          </div>
          <span className="text-slate-200 hidden sm:inline">|</span>
          <div className="flex items-center gap-2 hover:text-emerald-700 transition-colors cursor-pointer">
            <Globe size={12} /> Real-time Satellite
          </div>
          <span className="text-slate-200 hidden sm:inline">|</span>
          <div className="bg-emerald-50 px-4 py-2 rounded-full text-emerald-700 shadow-sm border border-emerald-100">
            Hệ thống cập nhật: 17/01/2026
          </div>
        </div>
      </footer>
    </div>
  );
}