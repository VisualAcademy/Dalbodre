# Dalbodre

[<img src="Dalbodre/wwwroot/images/dalbodre-logo.png" alt="Dalbodre" width="320" />](https://www.dalbodre.com/)

**달콤한 일상, 작은 쉼표.**  
*A Sweet Comma in Your Life.*

광주 달보드레 과자점의 공식 홈페이지이자 VisualAcademy의 **Blazor Server 11.0 시작하기** 강의 프로젝트입니다.

- 공식 홈페이지: https://www.dalbodre.com/
- GitHub: https://github.com/VisualAcademy/Dalbodre

## Projects

| 경로 | 설명 |
| --- | --- |
| [`Dalbodre/`](Dalbodre/) | 현재 홈페이지 및 .NET 11 강의 소스 |
| [`src/`](src/) | 이전 강의 소스 (.NET 9) |

```text
Dalbodre/
├── Dalbodre.slnx
├── Dalbodre/
│   └── Dalbodre.csproj
├── src/
│   └── Dalbodre/
│       ├── Dalbodre.sln
│       └── Dalbodre/
│           └── Dalbodre.csproj
├── .gitignore
├── LICENSE
└── README.md
```

## Getting Started

- Visual Studio 2026 (ASP.NET 및 웹 개발 워크로드)
- .NET 11 SDK
- Blazor Web App (Interactive Server)

루트의 `Dalbodre.slnx`를 열고 `https` 프로필로 실행합니다.

```bash
dotnet run --project Dalbodre/Dalbodre.csproj --launch-profile https
```

https://localhost:7100 에서 실행됩니다. 현재 홈페이지에는 별도의 데이터베이스 설정이 필요하지 않습니다.

이전 강의는 `src/Dalbodre/Dalbodre.sln`에서 실행할 수 있습니다. 해당 프로젝트는 .NET 9 및 SQL Server LocalDB 환경을 사용합니다.

## Pages

| 경로 | 내용 |
| --- | --- |
| `/` | 홈페이지 |
| `/about` | 달보드레 이야기 |
| `/products` | 제품 소개 |
| `/gallery` | 사진 갤러리 |
| `/history` | 달보드레의 추억 |
| `/notices` | 공지사항 |
| `/contact` | 찾아오시는 길 |
| `/legacy/index.html` | 2010년대 초 홈페이지 |

## Development

- `Dalbodre/Data/StoreInfo.cs`: 매장 정보 및 지도 좌표
- `Dalbodre/Data/ProductData.cs`: 제품 목록
- `Dalbodre/wwwroot/images/`: 로고 및 사진
- `Dalbodre/wwwroot/legacy/`: 옛 홈페이지
- `Dalbodre/Components/Shared/SeoHead.razor`: 검색 및 공유 메타데이터

지도는 Leaflet과 OpenStreetMap을 사용하며 인터넷 연결이 필요합니다. [지도 타일 사용 정책](https://operations.osmfoundation.org/policies/tiles/)을 참고하세요.

Azure App Service 게시 대상은 `Dalbodre/Dalbodre.csproj`입니다.

## Course

프로젝트 생성부터 GitHub 소스 관리, Microsoft Azure 게시 및 사용자 지정 도메인 연결까지의 개발 과정은 VisualAcademy의 **Blazor Server 11.0 시작하기** 강의에서 다룹니다.

## License

소스코드는 [MIT License](LICENSE)를 따릅니다. 외부 라이브러리는 각 라이선스를 따르며, 달보드레 로고와 사진 및 영상은 별도의 브랜드 콘텐츠입니다.
