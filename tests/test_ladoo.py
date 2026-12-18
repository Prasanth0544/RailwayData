import struct
import unittest

from Railway_data.reverse_engineering.decode_ladoo import decode_records


def record(start, points):
    header = struct.pack(">iHHBIBh", 16317, 0, 0, 0, start, 0, len(points))
    return header + b"".join(
        struct.pack(">hHHHhhBB", gid, delta << 1, dist, halt << 1, 0, 0, 0, 33)
        for gid, delta, dist, halt in points
    )


class DecoderTests(unittest.TestCase):
    def test_midnight_and_distance(self):
        raw = record(1430, [(90, 0, 0, 0), (91, 8, 149, 5), (92, 12, 149, 0)])
        train = decode_records(raw, {90: "CAPE"})[0]
        first, second, third = train["stops"]
        self.assertEqual(first["station_code"], "CAPE")
        self.assertEqual((second["arrival"], second["day"]), ("23:58", 1))
        self.assertEqual((second["departure"], second["departure_day"]), ("00:03", 2))
        self.assertEqual((third["arrival"], third["day"]), ("00:10", 2))
        self.assertEqual(train["total_distance_km"], 2.98)

    def test_record_boundary_and_day_reset(self):
        raw = record(0, [(1, 0, 0, 0), (2, 2880, 10, 0)])
        trains = decode_records(raw + raw, {})
        self.assertEqual(len(trains), 2)
        self.assertEqual(trains[0]["stops"][1]["day"], 3)
        self.assertEqual(trains[1]["stops"][0]["day"], 1)

    def test_truncated_record(self):
        self.assertEqual(decode_records(record(0, [(1, 0, 0, 0)])[:-1], {}), [])

    def test_strict_publish_rejects_partial_input(self):
        raw = record(0, [(1, 0, 0, 0)])
        self.assertEqual(len(decode_records(raw, {}, strict=True)), 1)
        with self.assertRaises(ValueError):
            decode_records(raw + raw[:-1], {}, strict=True)
