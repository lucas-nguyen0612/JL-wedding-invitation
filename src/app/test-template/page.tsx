import Template03 from '@/frontend/components/templates/template-03'

export default function TestPage() {
    const sampleData = {
        groom_name: "Antigravity Groom",
        bride_name: "Antigravity Bride",
        wedding_date: "25.12.2025"
    }

    return (
        <main>
            <Template03 data={sampleData} />
        </main>
    )
}
