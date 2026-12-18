"""Regression for careers.py. Run with python3 -I tools/sim/balance3/time_test.py."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


class TimeTest(unittest.TestCase):
    def test_idle_is_a_duration_and_active_is_paired_before_aggregation(self):
        # Three wait events can be much shorter than three days. Median total
        # minus median idle here is 0.75 days but median active is 1.00 day.
        with tempfile.TemporaryDirectory() as d:
            src = Path(d) / 'cases.jsonl'
            with src.open('w') as f:
                for i, (minutes, idle) in enumerate([(1440, 0), (1800, 1440), (2880, 720)]):
                    r = dict(status='ok', case=str(i), rep=0, variant='product', minutes=minutes,
                             days=round(minutes / 1440, 1), idle_days=i, idle_minutes=idle,
                             effort=dict(lost_minutes=360), inputs=33)
                    print(json.dumps(r), file=f)
                print(json.dumps(dict(status='error')), file=f)
            output = subprocess.check_output(
                [sys.executable, '-I', Path(__file__).with_name('careers.py'), src, 'cols=time'], text=True)
            self.assertEqual(output.splitlines()[-1], '| product | 3 | 1.25 | 0.50 | 1.00 | 0.25 | 3 | 360.0 | 33 |')


if __name__ == '__main__':
    unittest.main()
