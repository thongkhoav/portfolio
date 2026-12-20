---
title: Tự làm trang web cho mình bằng Claude, từ số 0 tới lên mạng
description: Chín bước để có một trang giới thiệu bản thân với link riêng, không cần biết code. Có sẵn câu nhắn để copy, và ghi rõ chỗ nào bạn phải tự làm.
date: 2026-12-20
category: Hướng dẫn AI
cover: /blog/claude-landing-page/cover.webp
coverAlt: Ảnh Thống Khoa ngồi làm việc bên cạnh hình vẽ một trang giới thiệu đang chạy ở địa chỉ vercel.app
draft: true
---

Đây là bản đầy đủ của video "Tự làm web cho mình bằng Claude" trên TikTok. Bạn làm theo từng bước, câu nhắn nào cũng có nút **Copy** để dán thẳng vào Claude.

Cuối cùng bạn sẽ có một trang giới thiệu về mình, kiểu như danh thiếp online: bạn làm nghề gì, làm ra sản phẩm gì, liên hệ ở đâu. Trang có link miễn phí để gửi cho ai cũng mở được, sau này muốn thì gắn tên miền riêng.

## Bạn cần chuẩn bị gì

- Một máy tính Mac hoặc Windows.
- Gói **Claude Pro**: 20 USD một tháng, hoặc 17 USD một tháng nếu trả theo năm (mình xem trên [trang giá của Claude](https://claude.com/pricing) ngày 20/12/2026, bạn xem lại giá lúc mua).
- Một email để tạo tài khoản Vercel miễn phí, chỗ đưa trang web lên mạng.
- Vài dòng về bản thân, và một tấm ảnh của bạn nếu muốn.

Không cần biết code. Phần lớn việc Claude tự làm, bạn chỉ cần nói rõ mình muốn gì và tự làm mấy chỗ đăng nhập lần đầu.

## Bước 1: Tải app Claude về máy

Vào [claude.com](https://claude.com), tải app cho máy của bạn rồi cài như app bình thường.

Phải dùng app chứ không dùng bản web, vì chỉ trong app thì Claude mới làm việc được với file trong máy bạn: tạo thư mục, viết code, mở trang lên xem. Bản trên trình duyệt không đụng được vào file trong máy.

## Bước 2: Mua gói Pro rồi đăng nhập

Để Claude đọc file trong máy và viết code cho mình, bạn cần gói Pro. So với gói Free, những chỗ khác nhau chính là:

| | Free | Pro |
|---|---|---|
| Giá | 0 USD | 20 USD / tháng (17 USD / tháng nếu trả năm) |
| Claude Code (làm việc với file, viết code) | Không có | Có |
| Model Opus, mạnh hơn | Không có | Có |
| Lượt dùng | Giới hạn | Nhiều hơn Free |

Gói Pro không có sẵn model **Fable**: muốn dùng thì phải trả thêm, chỉ gói Max và Ultra mới có sẵn. Làm một trang giới thiệu thì Opus là đủ.

Mua xong thì mở app và đăng nhập bằng tài khoản vừa mua.

**Mẹo chọn model:** ở ô chọn model ngay dưới khung chat, bạn cứ chọn **Opus**. Trong đó có mục **Effort**, tức là mức Claude nghĩ kỹ trước khi làm. Bạn để **medium** hoặc **high** là được: medium cho việc thường ngày, high khi muốn nó kiểm lại kỹ hơn. Mức cao hơn nữa thì tốn lượt dùng nhanh hơn mà làm trang giới thiệu cũng không cần.

## Bước 3: Mở tab Code, kể cho Claude nghe về mình

Bạn không cần tự tạo thư mục. Mở tab **Code** trong app, app sẽ hỏi bạn chọn một thư mục để làm việc. Chọn một chỗ dễ tìm, ví dụ thư mục **Documents**.

Rồi nhắn cho Claude tạo project và kể về mình. Có ảnh thì kéo thả vào khung chat luôn.

![Hình vẽ app Claude ở tab Code: thư mục Documents đang được chọn, bên trái hiện thư mục mới landing-page, khung chat có câu nhắn nhờ tạo project landing page](/blog/claude-landing-page/buoc-3-tab-code.webp "Hình vẽ lại cho gọn, không phải ảnh chụp app thật")

Câu nhắn mẫu, bạn thay phần trong ngoặc vuông bằng thông tin thật của mình:

```text
Tạo cho mình một project landing page tên landing-page trong thư mục này.
Mình là [tên], làm [nghề] ở [nơi].
Sản phẩm mình đã làm: [vài sản phẩm, dự án].
Kỹ năng: [vài kỹ năng].
Liên hệ: [TikTok, email, Zalo…].
Ảnh của mình mình đính kèm.
Trang phải đẹp trên cả điện thoại.
Chưa code vội, hỏi mình nếu thiếu thông tin.
```

Câu cuối giúp Claude hỏi lại những gì còn thiếu, thay vì tự đoán rồi viết sai về bạn.

## Bước 4: Cài một skill thiết kế

**Skill** là một bộ hướng dẫn dạy AI làm tốt một việc cụ thể. Skill thiết kế giúp trang của bạn đẹp và có gu hơn, không bị nhìn "như AI làm". Bạn không cần biết skill cài ở đâu, cứ nhắn Claude tự cài.

Chọn **một** skill thiết kế thôi. Các skill này cùng tự bật khi bạn nhờ làm giao diện, cài hai cái thì chúng chỉ dẫn ngược nhau. Skill soát lỗi như Impeccable thì dùng kèm được, vì nó chỉ kiểm cái đã làm.

| Skill | Hợp khi | Kho |
|---|---|---|
| frontend-design (của Anthropic) | Trang mới, chưa có ý gì: bắt AI chọn hướng thiết kế, kiểu chữ riêng trước khi code | [anthropics/skills](https://github.com/anthropics/skills) |
| Taste | Landing page, portfolio cần "có gu", làm theo ảnh tham khảo bạn đưa | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) |
| UI UX Pro Max | Chưa biết chọn màu, font: gợi ý phong cách, bảng màu, font theo ngành nghề | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |
| Impeccable (soát lỗi, dùng kèm được) | Đã có trang rồi, muốn soát lỗi thiết kế và đánh bóng lại | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) |

Không biết chọn cái nào thì dùng frontend-design. Câu nhắn mẫu:

```text
Cài skill frontend-design từ github.com/anthropics/skills cho project này.
```

## Bước 5: Tham khảo web mẫu, gửi cho Claude

Nếu chưa hình dung trang của mình trông ra sao thì lướt qua các trang sưu tầm web đẹp dưới đây. Không cần biết code, chỉ cần xem.

- [One Page Love, mục Personal](https://onepagelove.com/genre/personal): hơn 400 trang giới thiệu cá nhân một trang, lọc được theo kiểu (tối giản, nhiều màu…) và theo màu. Dễ lướt nhất cho người mới.
- [Land-book, mục Portfolio](https://land-book.com/design/portfolio): trang portfolio đẹp được chọn tay, cập nhật mỗi ngày.
- [Framer, mẫu Portfolio](https://www.framer.com/marketplace/templates/categories/portfolio/): chia theo nghề như nghệ sĩ, nhiếp ảnh, CV, bấm vào xem được trang chạy thật. Nhiều mẫu ở đây là mẫu bán, bạn chỉ cần xem và chụp lại kiểu mình thích.

Muốn xem những trang "đẹp nhất" thì có thêm [Awwwards, mục Portfolio](https://www.awwwards.com/websites/portfolio/), nhưng trang ở đó thường cầu kỳ, nhiều hiệu ứng, khó làm giống cho trang đầu tiên.

Thấy trang nào ưng nhất thì gửi Claude link hoặc ảnh chụp, bảo nó làm theo:

```text
Mình thích kiểu trang trong ảnh / link này: [dán link hoặc kéo ảnh vào].
Làm trang của mình theo kiểu đó rồi mở lên cho mình xem.
```

Bạn chỉ lấy mẫu để tham khảo kiểu dáng. Chữ và ảnh trên trang của bạn vẫn là của bạn.

## Bước 6: Sửa tới khi ưng

Thấy chỗ nào chưa đẹp hay cần sửa thì cứ chat với Claude bình thường, như nói với người thật:

```text
Đổi màu chủ đạo sang xanh dương, thêm nút gọi điện ở đầu trang.
```

Lần đầu Claude sửa file, app có thể hỏi bạn cho phép. Trong app có chế độ tự duyệt (như Auto, Accept edits) hoặc duyệt từng cái (Manual), người mới nên duyệt từng cái cho quen.

## Bước 7: Đưa lên mạng bằng Vercel

Đưa lên mạng không cần biết lệnh, cũng không cần GitHub. Bạn nhắn Claude đưa lên Vercel, nó tự cài công cụ của Vercel và tự chạy:

```text
Đưa trang này lên Vercel bằng Vercel CLI. Chưa có thì cài giúp mình.
Tới bước đăng nhập thì dừng lại chờ mình.
```

![Hình vẽ thẻ Claude hỏi cho phép chạy lệnh cài công cụ Vercel, cửa sổ lệnh chạy vercel login và vercel --prod, và ô vàng hiện link vercel.app](/blog/claude-landing-page/buoc-7-vercel.webp "Lần đầu có vài chỗ bạn phải tự làm")

Lần đầu có ba chỗ bạn phải tự làm:

1. Claude hỏi **cho phép chạy lệnh**: đọc lệnh, thấy đúng việc mình nhờ thì bấm cho phép.
2. Máy hỏi **mật khẩu** lúc cài công cụ: tự gõ mật khẩu máy. Đừng bao giờ đưa mật khẩu cho AI.
3. Claude mở trình duyệt để **đăng nhập Vercel**: tự đăng nhập, chưa có tài khoản thì tạo tài khoản miễn phí bằng email hoặc GitHub.

Xong là bạn có một link dạng `….vercel.app`, gửi ai cũng mở được. Gói Hobby của Vercel là miễn phí và có sẵn link `vercel.app` như vậy.

## Bước 8 (tuỳ chọn): Cất code lên GitHub để web tự cập nhật

Bước này không bắt buộc. Bạn làm khi muốn có chỗ cất code, và muốn mỗi lần sửa xong, đẩy code lên là web tự cập nhật, khỏi đưa lên lại.

![Sơ đồ ba ô: máy của bạn, nơi nhờ Claude sửa trang; đẩy lên GitHub, kho riêng tư cất code; rồi Vercel tự cập nhật web khi thấy code mới trên nhánh main](/blog/claude-landing-page/buoc-8-github.webp)

```text
Cất project này lên GitHub thành kho riêng tư bằng gh CLI (chưa có thì cài giúp mình),
rồi nối với project trên Vercel để mỗi lần mình đẩy code lên thì web tự cập nhật.
```

Lần đầu, Claude mở trình duyệt và đưa bạn **một mã dùng một lần** để dán vào trang GitHub lúc đăng nhập. Để kho ở chế độ **riêng tư** nếu trong đó có thông tin cá nhân.

## Bước 9: Gắn tên miền riêng (nếu có)

Bạn đã mua tên miền riêng thì nhờ Claude gắn vào project trên Vercel. Nó sẽ chỉ bạn cần chỉnh gì ở chỗ bạn mua tên miền.

```text
Mình đã mua tên miền [ten-mien-cua-ban.com]. Gắn tên miền này vào project trên Vercel,
rồi chỉ mình từng bước cần chỉnh ở chỗ mình mua tên miền.
```

Chưa rõ tên miền, hosting là gì thì bạn đọc thêm [bài về những gì một trang web cần](/blog/website-can-nhung-gi).

## Tóm lại: chỗ nào bạn phải tự làm

| Lúc nào | Bạn làm gì | Vì sao không để AI làm |
|---|---|---|
| Claude hỏi cho phép chạy lệnh hoặc sửa file | Đọc lệnh, thấy đúng việc mình nhờ thì bấm cho phép | Đây là chỗ bạn kiểm soát nó làm gì trên máy |
| Máy hỏi mật khẩu lúc cài công cụ | Tự gõ mật khẩu máy | Không đưa mật khẩu cho AI |
| Claude mở trình duyệt để đăng nhập Vercel | Tự đăng nhập, hoặc tạo tài khoản miễn phí | Tài khoản của bạn |
| GitHub đưa mã dùng một lần | Dán mã vào trang GitHub, bấm cho phép | Tài khoản của bạn |

<details>
<summary>Cho ai tò mò: các lệnh Claude sẽ chạy</summary>

Bạn không cần gõ những lệnh này, Claude tự chạy. Mình ghi ra để bạn đọc hiểu khi app hỏi cho phép.

- Cài Vercel CLI trên Mac: `curl -fsSL https://vercel.com/setup.sh | bash`. Trên Windows thì cài qua npm, cần Node.js 22 trở lên ([Vercel CLI](https://vercel.com/docs/cli)).
- `vercel login`: đăng nhập Vercel, lần đầu bạn tự làm trên trình duyệt ([vercel login](https://vercel.com/docs/cli/login)).
- `vercel --prod`: đưa thư mục lên mạng ([vercel deploy](https://vercel.com/docs/cli/deploy)).
- `gh auth login`: đăng nhập GitHub, mở trình duyệt kèm mã dùng một lần ([gh auth login](https://cli.github.com/manual/gh_auth_login)).
- `gh repo create landing-page --private --source=. --push`: tạo kho riêng tư từ thư mục và đẩy code lên ([gh repo create](https://cli.github.com/manual/gh_repo_create)).
- `vercel git connect`: nối project Vercel với kho GitHub, từ đó đẩy code lên nhánh `main` là web tự cập nhật ([vercel git](https://vercel.com/docs/cli/git)).

</details>

## Nguồn mình đã đọc

Mình xem các trang chính thức này ngày 20/12/2026. Giá và tên nút trong app có thể đổi sau ngày đó.

- [Claude: bảng giá các gói](https://claude.com/pricing)
- [Claude Code: bắt đầu với app trên máy tính](https://code.claude.com/docs/en/desktop-quickstart)
- [Claude Code: chọn model và mức effort](https://code.claude.com/docs/en/model-config)
- [Vercel: gói Hobby](https://vercel.com/docs/plans/hobby)
- [Vercel CLI](https://vercel.com/docs/cli)
- [GitHub CLI](https://cli.github.com/manual/)
