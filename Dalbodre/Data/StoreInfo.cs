namespace Dalbodre.Data;

public static class StoreInfo
{
    public const string Name = "달보드레 과자점";
    public const string Address = "광주 광산구 임방울대로 154-21 (운남동)";
    public const string Phone = "062-959-0406";
    public const string PhoneHref = "tel:062-959-0406";

    // 도로명주소 건물 기준 좌표 (WGS84). 실제 매장 출입구와 차이가 있을 수 있습니다.
    public const double Latitude = 35.1751145;
    public const double Longitude = 126.8199645;

    private static string MapQuery => Uri.EscapeDataString($"{Name} {Address}");
    public static string NaverMapUrl => $"https://map.naver.com/p/search/{MapQuery}";
    public static string KakaoMapUrl => $"https://map.kakao.com/link/search/{MapQuery}";
}
