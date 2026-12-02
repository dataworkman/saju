require "test_helper"

class SajuPdfGeneratorTest < ActiveSupport::TestCase
  test "renders a pdf with hangul text" do
    pdf = SajuPdfGenerator.render(
      { pillars: { year: "경오", month: "신사", day: "을해", hour: "경진" } },
      {
        introduction: "서울에서 태어난 사주입니다.",
        sections: [ { title: "사주팔자", body: "년주는 경오입니다.", takeaway: "기둥 네 개를 확인하세요." } ],
        disclaimer: "참고용입니다."
      },
      locale: "ko"
    )

    assert pdf.start_with?("%PDF")
    assert_operator pdf.bytesize, :>, 1000
  end
end
