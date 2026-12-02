
from app.schemas.event import Seat


ROWS = "ABCDEFGH"
#base_price: قیمت پایه بلیت رویداد
#session_id: شناسه سانس انتخاب‌شده

def generate_seats(
    base_price: int,
    session_id: str
) -> list[Seat]:

    seats = []

    seed = sum(
        ord(character)
        for character in session_id
    )
#تابع ord() کد عددی یک کاراکتر یونیکد را برمی‌گرداند.
    for row_index, row in enumerate(ROWS):

        if row_index < 2:
            tier = "vip"
            multiplier = 160

        elif row_index < 4:
            tier = "premium"
            multiplier = 130

        else:
            tier = "standard"
            multiplier = 100

        for number in range(1, 9):

            is_reserved = (
                row_index * 8 + number + seed
            ) % 7 == 0

            seat = Seat(
                id=f"{row}{number}",
                row=row,
                number=number,
                tier=tier,

                price=(
                    base_price * multiplier + 50
                ) // 100,

                status=(
                    "reserved"
                    if is_reserved
                    else "available"
                )
            )

            seats.append(seat)

    return seats
