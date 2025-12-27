import BaseTemplate from '../BaseTemplate'

export default function TemplatePage({ params }: { params: any }) {
  // In a real scenario, fetch data based on params or props
  const demoData = { page_title: "Hôn Lễ Của Chúng Tôi" }
  return <BaseTemplate data={demoData} />
}
