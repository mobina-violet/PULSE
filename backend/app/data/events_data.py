
from datetime import date
#ماژول تاریخ
from app.schemas.event import Event, EventSession


EVENTS = [
    Event(
        id=1,
        slug="night-pulse",
        title="نبض شب",
        category="concert",
        city="tehran",
        date=date(2026, 12, 10),
        price=450000,
        image="/images/hero/concert.webp",

        description=(
            "نبض شب، تجربه‌ای متفاوت از موسیقی زنده است؛ "
            "ترکیبی از صدا، نور و احساس."
        ),

        venue="سالن نمونه تهران",
        duration=90,

        sessions=[
            EventSession(
                id="concert-101",
                date=date(2026, 12, 10),
                time="18:00",
                available=True
            ),

            EventSession(
                id="concert-102",
                date=date(2026, 12, 10),
                time="21:00",
                available=True
            ),

            EventSession(
                id="concert-103",
                date=date(2026, 12, 10),
                time="23:00",
                available=False
            )
        ]
    ),

    Event(
        id=2,
        slug="beyond-the-image",
        title="فراتر از تصویر",
        category="cinema",
        city="tehran",
        date=date(2026, 12, 12),
        price=120000,
        image="/images/hero/cinema.webp",

        description=(
            "سفری به دنیای سینما و داستان‌هایی "
            "که مرز میان خیال و واقعیت را از بین می‌برند."
        ),

        venue="پردیس سینمایی نمونه",
        duration=110,

        sessions=[
            EventSession(
                id="cinema-201",
                date=date(2026, 12, 12),
                time="16:00",
                available=True
            ),

            EventSession(
                id="cinema-202",
                date=date(2026, 12, 12),
                time="19:00",
                available=True
            )
        ]
    ),

    Event(
        id=3,
        slug="the-last-act",
        title="آخرین پرده",
        category="theater",
        city="shiraz",
        date=date(2026, 12, 15),
        price=250000,
        image="/images/hero/theater.webp",

        description=(
            "روایتی زنده از احساسات، انتخاب‌ها "
            "و داستان‌هایی که روی صحنه جان می‌گیرند."
        ),

        venue="تالار نمایش نمونه شیراز",
        duration=75,

        sessions=[
            EventSession(
                id="theater-301",
                date=date(2026, 12, 15),
                time="17:00",
                available=True
            ),

            EventSession(
                id="theater-302",
                date=date(2026, 12, 15),
                time="20:00",
                available=False
            )
        ]
    )
]


#-> Event \| None	نوع خروجی مورد انتظار
#for event in EVENTS	پیمایش تمام رویدادها

def find_event(slug: str) -> Event | None:
    for event in EVENTS:
        if event.slug == slug:
            return event

    return None


def find_session(
    session_id: str
) -> tuple[Event, EventSession] | None:

    for event in EVENTS:
        for session in event.sessions:
            if session.id == session_id:
                return event, session

    return None
