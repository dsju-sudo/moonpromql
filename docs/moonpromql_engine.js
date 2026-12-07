var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP211dsju_2dsudo10moonpromql11LintFinding(param0, param1, param2, param3) {
  this.code = param0;
  this.severity = param1;
  this.message = param2;
  this.suggestion = param3;
}
function _M0DTP211dsju_2dsudo10moonpromql5Value6Scalar(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo10moonpromql5Value6Scalar.prototype.$tag = 0;
function _M0DTP211dsju_2dsudo10moonpromql5Value6StrVal(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo10moonpromql5Value6StrVal.prototype.$tag = 1;
function _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo10moonpromql5Value6Vector.prototype.$tag = 2;
function _M0DTP211dsju_2dsudo10moonpromql5Value6Matrix(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo10moonpromql5Value6Matrix.prototype.$tag = 3;
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
var _M0FPB21int64__to__string__js = (num, radix) => BigInt.asIntN(64, num).toString(radix);
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGdE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGbE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGOUiiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB12MutArrayViewGlE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB12MutArrayViewGdE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0TPB9ArrayViewGcE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGUssEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGlRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRP211dsju_2dsudo10moonpromql10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGlRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError.prototype.$tag = 1;
function _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRP211dsju_2dsudo10moonpromql10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64(a) {
  return Number(BigInt.asIntN(64, a));
}
function _M0TP211dsju_2dsudo10moonpromql13RecordingRule(param0, param1, param2) {
  this.record = param0;
  this.expr_str = param1;
  this.labels = param2;
}
function _M0TP211dsju_2dsudo10moonpromql9AlertRule(param0, param1, param2, param3, param4) {
  this.name = param0;
  this.expr_str = param1;
  this.for_ms = param2;
  this.labels = param3;
  this.annotations = param4;
}
function _M0TP211dsju_2dsudo10moonpromql14ExpectedSample(param0, param1) {
  this.labels_prom = param0;
  this.value = param1;
}
function _M0TP211dsju_2dsudo10moonpromql12ExprTestCase(param0, param1, param2, param3) {
  this.expr = param0;
  this.eval_time_ms = param1;
  this.expected = param2;
  this.tolerance = param3;
}
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql14ExpectedSampleE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211dsju_2dsudo10moonpromql17YamlExpectedAlert(param0, param1) {
  this.exp_labels = param0;
  this.exp_annotations = param1;
}
function _M0TP211dsju_2dsudo10moonpromql20YamlAlertExpectation(param0, param1, param2, param3, param4) {
  this.alertname = param0;
  this.eval_time_ms = param1;
  this.expected_count = param2;
  this.required_labels = param3;
  this.expected_alerts = param4;
}
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql17YamlExpectedAlertE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211dsju_2dsudo10moonpromql13YamlTestGroup(param0, param1, param2, param3, param4) {
  this.name = param0;
  this.series_interval_ms = param1;
  this.input_series = param2;
  this.expr_tests = param3;
  this.alert_tests = param4;
}
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql20YamlAlertExpectationE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGUisEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGlE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql13RecordingRuleE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql9AlertRuleE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql13YamlTestGroupE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGbE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGsE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGRPB5ArrayGsEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGRPB5ArrayGRP211dsju_2dsudo10moonpromql12ExprTestCaseEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGRPB5ArrayGRP211dsju_2dsudo10moonpromql20YamlAlertExpectationEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGRPB5ArrayGUssEEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGRPB5ArrayGRP211dsju_2dsudo10moonpromql14ExpectedSampleEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGdE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGRPB5ArrayGRP211dsju_2dsudo10moonpromql17YamlExpectedAlertEE(param0) {
  this.val = param0;
}
function _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql13YamlRuleSuiteRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql13YamlRuleSuiteRP211dsju_2dsudo10moonpromql10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql13YamlRuleSuiteRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql13YamlRuleSuiteRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TP211dsju_2dsudo10moonpromql13YamlRuleSuite(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.evaluation_interval_ms = param0;
  this.series_interval_ms = param1;
  this.recording_rules = param2;
  this.alert_rules = param3;
  this.input_series = param4;
  this.expr_tests = param5;
  this.alert_tests = param6;
  this.test_groups = param7;
}
function $compare_float(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TP211dsju_2dsudo10moonpromql6Labels(param0) {
  this.pairs = param0;
}
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql9LabelPairE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211dsju_2dsudo10moonpromql9LabelPair(param0, param1) {
  this.name = param0;
  this.value = param1;
}
function _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleERP211dsju_2dsudo10moonpromql9EvalErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleERP211dsju_2dsudo10moonpromql9EvalErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleERP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleERP211dsju_2dsudo10moonpromql9EvalErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql6LabelsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211dsju_2dsudo10moonpromql12VectorSample(param0, param1, param2) {
  this.labels = param0;
  this.ts_ms = param1;
  this.value = param2;
}
function _M0TPB5ArrayGUsiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPB5ArrayGUddEEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGUddEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql13CharClassItemE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP211dsju_2dsudo10moonpromql13CharClassItem6Single(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo10moonpromql13CharClassItem6Single.prototype.$tag = 0;
function _M0DTP211dsju_2dsudo10moonpromql13CharClassItem5Range(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP211dsju_2dsudo10moonpromql13CharClassItem5Range.prototype.$tag = 1;
function _M0DTP211dsju_2dsudo10moonpromql13CharClassItem5Digit() {}
_M0DTP211dsju_2dsudo10moonpromql13CharClassItem5Digit.prototype.$tag = 2;
var _M0DTP211dsju_2dsudo10moonpromql13CharClassItem5Digit__ = new _M0DTP211dsju_2dsudo10moonpromql13CharClassItem5Digit();
function _M0DTP211dsju_2dsudo10moonpromql13CharClassItem4Word() {}
_M0DTP211dsju_2dsudo10moonpromql13CharClassItem4Word.prototype.$tag = 3;
var _M0DTP211dsju_2dsudo10moonpromql13CharClassItem4Word__ = new _M0DTP211dsju_2dsudo10moonpromql13CharClassItem4Word();
function _M0DTP211dsju_2dsudo10moonpromql13CharClassItem5Space() {}
_M0DTP211dsju_2dsudo10moonpromql13CharClassItem5Space.prototype.$tag = 4;
var _M0DTP211dsju_2dsudo10moonpromql13CharClassItem5Space__ = new _M0DTP211dsju_2dsudo10moonpromql13CharClassItem5Space();
function _M0DTP211dsju_2dsudo10moonpromql6ReNode5Empty() {}
_M0DTP211dsju_2dsudo10moonpromql6ReNode5Empty.prototype.$tag = 0;
var _M0DTP211dsju_2dsudo10moonpromql6ReNode5Empty__ = new _M0DTP211dsju_2dsudo10moonpromql6ReNode5Empty();
function _M0DTP211dsju_2dsudo10moonpromql6ReNode7AnyChar() {}
_M0DTP211dsju_2dsudo10moonpromql6ReNode7AnyChar.prototype.$tag = 1;
var _M0DTP211dsju_2dsudo10moonpromql6ReNode7AnyChar__ = new _M0DTP211dsju_2dsudo10moonpromql6ReNode7AnyChar();
function _M0DTP211dsju_2dsudo10moonpromql6ReNode7Literal(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo10moonpromql6ReNode7Literal.prototype.$tag = 2;
function _M0DTP211dsju_2dsudo10moonpromql6ReNode9CharClass(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP211dsju_2dsudo10moonpromql6ReNode9CharClass.prototype.$tag = 3;
function _M0DTP211dsju_2dsudo10moonpromql6ReNode3Seq(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo10moonpromql6ReNode3Seq.prototype.$tag = 4;
function _M0DTP211dsju_2dsudo10moonpromql6ReNode3Alt(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo10moonpromql6ReNode3Alt.prototype.$tag = 5;
function _M0DTP211dsju_2dsudo10moonpromql6ReNode6Repeat(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP211dsju_2dsudo10moonpromql6ReNode6Repeat.prototype.$tag = 6;
function _M0DTP211dsju_2dsudo10moonpromql6ReNode5Group(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP211dsju_2dsudo10moonpromql6ReNode5Group.prototype.$tag = 7;
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql6ReNodeE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211dsju_2dsudo10moonpromql8ReParser(param0, param1, param2) {
  this.chars = param0;
  this.pos = param1;
  this.group_count = param2;
}
function $i64_trunc_f64(a) {
  if (Number.isNaN(a)) return 0n;
  if (a >= 9223372036854775807) return 9223372036854775807n;
  if (a <= -9223372036854775808) return 9223372036854775808n;
  return BigInt.asUintN(64, BigInt(Math.trunc(a)));
}
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql6SeriesE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12MatrixSeriesE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql6SampleE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211dsju_2dsudo10moonpromql12MatrixSeries(param0, param1) {
  this.labels = param0;
  this.samples = param1;
}
function _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12MatrixSeriesERP211dsju_2dsudo10moonpromql9EvalErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12MatrixSeriesERP211dsju_2dsudo10moonpromql9EvalErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12MatrixSeriesERP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12MatrixSeriesERP211dsju_2dsudo10moonpromql9EvalErrorE2Ok.prototype.$tag = 1;
function _M0TP211dsju_2dsudo10moonpromql6Sample(param0, param1) {
  this.ts_ms = param0;
  this.value = param1;
}
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql5TokenE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql5TokenERP211dsju_2dsudo10moonpromql10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql5TokenERP211dsju_2dsudo10moonpromql10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql5TokenERP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql5TokenERP211dsju_2dsudo10moonpromql10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TP211dsju_2dsudo10moonpromql5Token(param0, param1) {
  this.kind = param0;
  this.pos = param1;
}
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind5Ident(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind5Ident.prototype.$tag = 0;
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind6Number(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind6Number.prototype.$tag = 1;
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind8Duration(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind8Duration.prototype.$tag = 2;
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Str(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Str.prototype.$tag = 3;
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind6LParen() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind6LParen.prototype.$tag = 4;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind6LParen__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind6LParen();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RParen() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind6RParen.prototype.$tag = 5;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RParen__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RParen();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind6LBrace() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind6LBrace.prototype.$tag = 6;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind6LBrace__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind6LBrace();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RBrace() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind6RBrace.prototype.$tag = 7;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RBrace__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RBrace();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind8LBracket() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind8LBracket.prototype.$tag = 8;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind8LBracket__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind8LBracket();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind8RBracket() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind8RBracket.prototype.$tag = 9;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind8RBracket__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind8RBracket();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind5Comma() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind5Comma.prototype.$tag = 10;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind5Comma__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind5Comma();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind5Colon() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind5Colon.prototype.$tag = 11;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind5Colon__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind5Colon();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind2At() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind2At.prototype.$tag = 12;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind2At__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind2At();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Add() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Add.prototype.$tag = 13;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Add__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Add();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Sub() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Sub.prototype.$tag = 14;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Sub__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Sub();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Mul() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Mul.prototype.$tag = 15;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Mul__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Mul();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Div() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Div.prototype.$tag = 16;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Div__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Div();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Mod() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Mod.prototype.$tag = 17;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Mod__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Mod();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Pow() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Pow.prototype.$tag = 18;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Pow__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Pow();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind6Assign() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind6Assign.prototype.$tag = 19;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind6Assign__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind6Assign();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Eql() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Eql.prototype.$tag = 20;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Eql__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Eql();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Neq() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Neq.prototype.$tag = 21;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Neq__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Neq();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Lte() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Lte.prototype.$tag = 22;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Lte__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Lte();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Gte() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Gte.prototype.$tag = 23;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Gte__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Gte();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind2Lt() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind2Lt.prototype.$tag = 24;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind2Lt__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind2Lt();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind2Gt() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind2Gt.prototype.$tag = 25;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind2Gt__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind2Gt();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind8EqlRegex() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind8EqlRegex.prototype.$tag = 26;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind8EqlRegex__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind8EqlRegex();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind8NeqRegex() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind8NeqRegex.prototype.$tag = 27;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind8NeqRegex__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind8NeqRegex();
function _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Eof() {}
_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Eof.prototype.$tag = 28;
var _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Eof__ = new _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Eof();
function _M0DTPC16result6ResultGuRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP211dsju_2dsudo10moonpromql10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGUlOlERP211dsju_2dsudo10moonpromql10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUlOlERP211dsju_2dsudo10moonpromql10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUlOlERP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUlOlERP211dsju_2dsudo10moonpromql10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGsERP211dsju_2dsudo10moonpromql10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGsERP211dsju_2dsudo10moonpromql10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGsERP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGsERP211dsju_2dsudo10moonpromql10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql8GroupingRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql8GroupingRP211dsju_2dsudo10moonpromql10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql8GroupingRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql8GroupingRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTP211dsju_2dsudo10moonpromql8Grouping7NoGroup() {}
_M0DTP211dsju_2dsudo10moonpromql8Grouping7NoGroup.prototype.$tag = 0;
var _M0DTP211dsju_2dsudo10moonpromql8Grouping7NoGroup__ = new _M0DTP211dsju_2dsudo10moonpromql8Grouping7NoGroup();
function _M0DTP211dsju_2dsudo10moonpromql8Grouping2By(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo10moonpromql8Grouping2By.prototype.$tag = 1;
function _M0DTP211dsju_2dsudo10moonpromql8Grouping7Without(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo10moonpromql8Grouping7Without.prototype.$tag = 2;
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12LabelMatcherE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12LabelMatcherERP211dsju_2dsudo10moonpromql10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12LabelMatcherERP211dsju_2dsudo10moonpromql10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12LabelMatcherERP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12LabelMatcherERP211dsju_2dsudo10moonpromql10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TP211dsju_2dsudo10moonpromql12LabelMatcher(param0, param1, param2) {
  this.name = param0;
  this.op = param1;
  this.value = param2;
}
function _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql14VectorMatchingRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql14VectorMatchingRP211dsju_2dsudo10moonpromql10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql14VectorMatchingRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql14VectorMatchingRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TP211dsju_2dsudo10moonpromql14VectorMatching(param0, param1, param2, param3, param4) {
  this.card = param0;
  this.on = param1;
  this.matching_labels = param2;
  this.include_labels = param3;
  this.return_bool = param4;
}
function _M0DTP211dsju_2dsudo10moonpromql4Expr13NumberLiteral(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo10moonpromql4Expr13NumberLiteral.prototype.$tag = 0;
function _M0DTP211dsju_2dsudo10moonpromql4Expr13StringLiteral(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo10moonpromql4Expr13StringLiteral.prototype.$tag = 1;
function _M0DTP211dsju_2dsudo10moonpromql4Expr14VectorSelector(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP211dsju_2dsudo10moonpromql4Expr14VectorSelector.prototype.$tag = 2;
function _M0DTP211dsju_2dsudo10moonpromql4Expr14MatrixSelector(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP211dsju_2dsudo10moonpromql4Expr14MatrixSelector.prototype.$tag = 3;
function _M0DTP211dsju_2dsudo10moonpromql4Expr12SubqueryExpr(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP211dsju_2dsudo10moonpromql4Expr12SubqueryExpr.prototype.$tag = 4;
function _M0DTP211dsju_2dsudo10moonpromql4Expr9UnaryExpr(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP211dsju_2dsudo10moonpromql4Expr9UnaryExpr.prototype.$tag = 5;
function _M0DTP211dsju_2dsudo10moonpromql4Expr10BinaryExpr(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP211dsju_2dsudo10moonpromql4Expr10BinaryExpr.prototype.$tag = 6;
function _M0DTP211dsju_2dsudo10moonpromql4Expr13AggregateExpr(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP211dsju_2dsudo10moonpromql4Expr13AggregateExpr.prototype.$tag = 7;
function _M0DTP211dsju_2dsudo10moonpromql4Expr8CallExpr(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP211dsju_2dsudo10moonpromql4Expr8CallExpr.prototype.$tag = 8;
function _M0DTP211dsju_2dsudo10moonpromql4Expr9ParenExpr(param0) {
  this._0 = param0;
}
_M0DTP211dsju_2dsudo10moonpromql4Expr9ParenExpr.prototype.$tag = 9;
function _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql4ExprE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211dsju_2dsudo10moonpromql6Parser(param0, param1) {
  this.tokens = param0;
  this.pos = param1;
}
function _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql17AlertStepSnapshotERP211dsju_2dsudo10moonpromql9EvalErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql17AlertStepSnapshotERP211dsju_2dsudo10moonpromql9EvalErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql17AlertStepSnapshotERP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql17AlertStepSnapshotERP211dsju_2dsudo10moonpromql9EvalErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGlE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql17AlertStepSnapshotE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql13AlertInstanceE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP211dsju_2dsudo10moonpromql13AlertInstance(param0, param1, param2, param3, param4, param5) {
  this.rule_name = param0;
  this.labels = param1;
  this.annotations = param2;
  this.state = param3;
  this.active_since_ms = param4;
  this.value = param5;
}
function _M0TP211dsju_2dsudo10moonpromql17AlertStepSnapshot(param0, param1, param2) {
  this.ts_ms = param0;
  this.firing = param1;
  this.pending = param2;
}
function _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql17AlertStepSnapshotERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql17AlertStepSnapshotERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql17AlertStepSnapshotERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql17AlertStepSnapshotERPC15error5ErrorE2Ok.prototype.$tag = 1;
function $compare_int64(a, b) {
  const c = BigInt.asIntN(64, a);
  const d = BigInt.asIntN(64, b);
  if (c < d) return -1;
  if (c > d) return 1;
  return 0;
}
function _M0TP211dsju_2dsudo10moonpromql6Series(param0, param1, param2) {
  this.labels = param0;
  this.samples = param1;
  this.stale_ts = param2;
}
function _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql15RuleGroupResultRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql15RuleGroupResultRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql15RuleGroupResultRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql15RuleGroupResultRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP211dsju_2dsudo10moonpromql15RuleGroupResult(param0, param1, param2) {
  this.group_name = param0;
  this.rules_evaluated = param1;
  this.samples_written = param2;
}
function _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql6LabelsRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql6LabelsRP211dsju_2dsudo10moonpromql10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql6LabelsRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql6LabelsRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRP211dsju_2dsudo10moonpromql10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TP211dsju_2dsudo10moonpromql4Tsdb(param0) {
  this.series = param0;
}
function _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql14RuleTestReportRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql14RuleTestReportRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql14RuleTestReportRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql14RuleTestReportRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP211dsju_2dsudo10moonpromql14RuleTestReport(param0, param1, param2, param3) {
  this.spec_name = param0;
  this.passed = param1;
  this.failed = param2;
  this.failures = param3;
}
function _M0TP211dsju_2dsudo10moonpromql15QueryComplexity(param0, param1, param2, param3, param4) {
  this.node_count = param0;
  this.max_depth = param1;
  this.selector_count = param2;
  this.regex_matcher_count = param3;
  this.subquery_count = param4;
}
function _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql11LintFindingE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
function _M0FP15Error10to__string(_e) {
  const _f = _M0FP15Error10_2amethods[_e.$tag]._1;
  return _f(_e);
}
var _M0FP15Error13_2amethods__0 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo10moonpromql9EvalErrorE };
var _M0FP15Error13_2amethods__1 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo10moonpromql10ParseErrorE };
var _M0FP15Error10_2amethods = [_M0FP15Error13_2amethods__0, _M0FP15Error13_2amethods__1];
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
var _M0FP211dsju_2dsudo10moonpromql17at__end__sentinel = 9223372036854775810n;
var _M0FP211dsju_2dsudo10moonpromql19at__start__sentinel = 9223372036854775809n;
var _M0FP211dsju_2dsudo10moonpromql22unset__bound__sentinel = 9223372036854775808n;
var _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN5tupleS2762 = { _0: 1n, _1: 2 };
var _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN6constrS2763 = _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN5tupleS2762;
var _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN5tupleS2764 = { _0: 1000n, _1: 1 };
var _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN6constrS2765 = _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN5tupleS2764;
var _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN5tupleS2766 = { _0: 60000n, _1: 1 };
var _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN6constrS2767 = _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN5tupleS2766;
var _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN5tupleS2768 = { _0: 3600000n, _1: 1 };
var _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN6constrS2769 = _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN5tupleS2768;
var _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN5tupleS2770 = { _0: 86400000n, _1: 1 };
var _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN6constrS2771 = _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN5tupleS2770;
var _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN5tupleS2772 = { _0: 604800000n, _1: 1 };
var _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN6constrS2773 = _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN5tupleS2772;
var _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN5tupleS2774 = { _0: 31536000000n, _1: 1 };
var _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN6constrS2775 = _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN5tupleS2774;
var _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4137 = 0;
var _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4138 = 1;
var _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4139 = 2;
var _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4140 = 3;
var _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4141 = 4;
var _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4142 = 5;
var _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4143 = 6;
var _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4144 = 7;
var _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4145 = 8;
var _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4146 = 9;
var _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4147 = 10;
var _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4148 = 11;
var _M0FP211dsju_2dsudo10moonpromql16format__durationN5tupleS4481 = { _0: 31536000000n, _1: "y" };
var _M0FP211dsju_2dsudo10moonpromql16format__durationN5tupleS4482 = { _0: 604800000n, _1: "w" };
var _M0FP211dsju_2dsudo10moonpromql16format__durationN5tupleS4483 = { _0: 86400000n, _1: "d" };
var _M0FP211dsju_2dsudo10moonpromql16format__durationN5tupleS4484 = { _0: 3600000n, _1: "h" };
var _M0FP211dsju_2dsudo10moonpromql16format__durationN5tupleS4485 = { _0: 60000n, _1: "m" };
var _M0FP211dsju_2dsudo10moonpromql16format__durationN5tupleS4486 = { _0: 1000n, _1: "s" };
var _M0FP211dsju_2dsudo10moonpromql16format__durationN5tupleS4487 = { _0: 1n, _1: "ms" };
var _M0MP211dsju_2dsudo10moonpromql6Parser16parse__modifiersN6constrS4120 = "offset";
var _M0MP211dsju_2dsudo10moonpromql6Parser23parse__vector__matchingN6constrS4179 = "bool";
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4193 = { _0: 5, _1: 6, _2: true };
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4194 = _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4193;
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4195 = { _0: 2, _1: 5, _2: false };
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4196 = _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4195;
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4197 = { _0: 3, _1: 5, _2: false };
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4198 = _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4197;
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4199 = { _0: 4, _1: 5, _2: false };
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4200 = _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4199;
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4201 = { _0: 0, _1: 4, _2: false };
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4202 = _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4201;
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4203 = { _0: 1, _1: 4, _2: false };
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4204 = _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4203;
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4205 = { _0: 6, _1: 3, _2: false };
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4206 = _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4205;
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4207 = { _0: 7, _1: 3, _2: false };
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4208 = _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4207;
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4209 = { _0: 8, _1: 3, _2: false };
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4210 = _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4209;
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4211 = { _0: 9, _1: 3, _2: false };
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4212 = _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4211;
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4213 = { _0: 10, _1: 3, _2: false };
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4214 = _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4213;
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4215 = { _0: 11, _1: 3, _2: false };
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4216 = _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4215;
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4217 = { _0: 12, _1: 2, _2: false };
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4218 = _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4217;
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4219 = { _0: 14, _1: 2, _2: false };
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4220 = _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4219;
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4221 = { _0: 13, _1: 1, _2: false };
var _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4222 = _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN5tupleS4221;
var _M0MP211dsju_2dsudo10moonpromql6Parser14parse__postfixN6constrS4244 = "offset";
var _M0FP211dsju_2dsudo10moonpromql17parse__float__strN6recordS2808 = new _M0TPC16string10StringView("0x", 0, 2);
var _M0MPC16string10StringView4findN6constrS1101 = 0;
var _M0FP211dsju_2dsudo10moonpromql15check__matchersN6recordS4926 = new _M0TP211dsju_2dsudo10moonpromql11LintFinding("EMPTY_SELECTOR", 2, "Selector '{}' has neither a metric name nor any label matchers.", "Specify a metric name or at least one non-empty label matcher.");
var _M0FP211dsju_2dsudo10moonpromql15check__matchersN6recordS4927 = new _M0TPC16string10StringView("|", 0, 1);
var _M0FP211dsju_2dsudo10moonpromql15check__matchersN6recordS4928 = new _M0TPC16string10StringView("*", 0, 1);
var _M0FP211dsju_2dsudo10moonpromql15check__matchersN6recordS4929 = new _M0TPC16string10StringView("+", 0, 1);
var _M0FP211dsju_2dsudo10moonpromql15check__matchersN6recordS4930 = new _M0TPC16string10StringView(".", 0, 1);
var _M0FP211dsju_2dsudo10moonpromql15check__matchersN6recordS4931 = new _M0TPC16string10StringView("[", 0, 1);
var _M0FP211dsju_2dsudo10moonpromql15check__matchersN6recordS4932 = new _M0TPC16string10StringView("?", 0, 1);
var _M0FP211dsju_2dsudo10moonpromql15check__matchersN6recordS4933 = new _M0TPC16string10StringView("^", 0, 1);
var _M0FP211dsju_2dsudo10moonpromql15check__matchersN6recordS4934 = new _M0TPC16string10StringView("$", 0, 1);
var _M0FP211dsju_2dsudo10moonpromql17is__counter__nameN6recordS4920 = new _M0TPC16string10StringView("_total", 0, 6);
var _M0FP211dsju_2dsudo10moonpromql17is__counter__nameN6recordS4921 = new _M0TPC16string10StringView("_count", 0, 6);
var _M0FP211dsju_2dsudo10moonpromql17is__counter__nameN6recordS4922 = new _M0TPC16string10StringView("_bucket", 0, 7);
var _M0FP211dsju_2dsudo10moonpromql17is__counter__nameN6recordS4923 = new _M0TPC16string10StringView("_created", 0, 8);
var _M0FP211dsju_2dsudo10moonpromql10lint__walkN6recordS4943 = new _M0TP211dsju_2dsudo10moonpromql11LintFinding("DIV_BY_ZERO_LITERAL", 2, "Division by literal 0 produces +Inf/-Inf/NaN.", "Check divisor expression.");
var _M0FP211dsju_2dsudo10moonpromql10lint__walkN6recordS4944 = new _M0TP211dsju_2dsudo10moonpromql11LintFinding("HISTOGRAM_MISSING_LE", 2, "histogram_quantile() inner sum by (...) drops required 'le' bucket label.", "Add 'le' to the grouping clause, e.g., sum by (le, ...).");
var _M0FP211dsju_2dsudo10moonpromql10lint__walkN6recordS4945 = new _M0TP211dsju_2dsudo10moonpromql11LintFinding("HISTOGRAM_MISSING_LE", 2, "histogram_quantile() inner sum() without 'by (le)' destroys histogram buckets.", "Use sum by (le) (rate(..._bucket[5m])).");
var _M0MP211dsju_2dsudo10moonpromql8ReParser25parse__braced__quantifierN6constrS3403 = 125;
var _M0MP211dsju_2dsudo10moonpromql8ReParser25parse__braced__quantifierN6constrS3404 = 125;
var _M0MP211dsju_2dsudo10moonpromql8ReParser12parse__classN6constrS3377 = 94;
var _M0MP211dsju_2dsudo10moonpromql8ReParser12parse__classN6constrS3378 = 45;
var _M0MP211dsju_2dsudo10moonpromql8ReParser10parse__altN6constrS3417 = 124;
var _M0MP211dsju_2dsudo10moonpromql8ReParser17parse__quantifiedN6constrS3428 = 63;
var _M0MP211dsju_2dsudo10moonpromql8ReParser17parse__quantifiedN6constrS3429 = 63;
var _M0MP211dsju_2dsudo10moonpromql8ReParser17parse__quantifiedN6constrS3430 = 1;
var _M0MP211dsju_2dsudo10moonpromql8ReParser11parse__atomN6constrS3443 = 41;
var _M0FP211dsju_2dsudo10moonpromql20eval__function__callN6constrS3734 = new _M0DTP211dsju_2dsudo10moonpromql5Value6Scalar(3.1415926535897931);
var _M0FP211dsju_2dsudo10moonpromql20eval__function__callN6constrS3735 = new _M0DTPC16option6OptionGdE4Some(1);
var _M0MPC16string6String4trimN6recordS1673 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0MP211dsju_2dsudo10moonpromql4Tsdb18load__prom__seriesN6recordS4610 = new _M0TPC16string10StringView("#", 0, 1);
var _M0MP211dsju_2dsudo10moonpromql4Tsdb18load__prom__seriesN6recordS4611 = new _M0TPC16string10StringView("_x", 0, 2);
var _M0MP211dsju_2dsudo10moonpromql4Tsdb18load__prom__seriesN6recordS4612 = new _M0TPC16string10StringView("stalex", 0, 6);
var _M0FP211dsju_2dsudo10moonpromql23render__alert__templateN6recordS4329 = new _M0TPC16string10StringView("{{", 0, 2);
var _M0FP211dsju_2dsudo10moonpromql23render__alert__templateN6recordS4330 = new _M0TPC16string10StringView("$labels.", 0, 8);
var _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN6recordS2853 = new _M0TPC16string10StringView("- ", 0, 2);
var _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN6recordS2854 = new _M0TPC16string10StringView("- ", 0, 2);
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP211dsju_2dsudo10moonpromql13YamlTestGroupEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGlE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP211dsju_2dsudo10moonpromql13YamlTestGroupEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGlE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGlE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGlE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGlE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0IP016_24default__implPB2Eq10not__equalGRP211dsju_2dsudo10moonpromql9TokenKindE(x, y) {
  return !_M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo10moonpromql9EvalErrorE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP211dsju_2dsudo10moonpromql9EvalErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo10moonpromql10ParseErrorE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP211dsju_2dsudo10moonpromql10ParseErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC15int645Int6418to__string_2einner(self, radix) {
  return _M0FPB21int64__to__string__js(self, radix);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MPC16string6String11from__array(chars) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(Math.imul(chars.end - chars.start | 0, 4) | 0);
  const _bind = chars.end - chars.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const c = chars.buf[chars.start + _ | 0];
      _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS1101;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string10StringView11has__suffix(self, str) {
  const self_len = self.end - self.start | 0;
  const str_len = str.end - str.start | 0;
  if (str_len <= self_len) {
    const start = self_len - str_len | 0;
    return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
  } else {
    return false;
  }
}
function _M0MPC16string6String11has__suffix(self, str) {
  return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC15array5Array13Array_2einnerGcE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGcE([], 0) : new _M0TPB5ArrayGcE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGlE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGdE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGlE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGlE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGdE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGlE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGlE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGlE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array7reallocGdE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGdE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGdE(self, new_cap);
}
function _M0MPC15array5Array4pushGlE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGlE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGdE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGdE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0MPC16string6String8contains(self, str) {
  return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos < end) {
      const _p = str.charCodeAt(pos);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos > start) {
      const _p = str.charCodeAt(pos - 1 | 0);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS1673;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0IPC16string6StringPB7Compare7compare(self, other) {
  const len = self.length;
  const _bind = $compare_int(len, other.length);
  if (_bind === 0) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const x = self.charCodeAt(i);
        const y = other.charCodeAt(i);
        if (x !== y) {
          return x < y ? -1 : 1;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return 0;
  } else {
    return _bind;
  }
}
function _M0MPC16string6String9to__array(self) {
  const chars = _M0MPC15array5Array13Array_2einnerGcE(self.length);
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = self.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGcE(chars, _decoded_char);
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return chars;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(len) {
  return new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGdE(len) {
  return new _M0TPB5ArrayGdE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGbE(len) {
  return new _M0TPB5ArrayGbE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGOUiiEE(len) {
  return new _M0TPB5ArrayGOUiiEE(new Array(len), len);
}
function _M0IPC16option6OptionPB2Eq5equalGcE(self, other) {
  if (self === -1) {
    return other === -1;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === -1) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _x === _y;
    }
  }
}
function _M0IPC16option6OptionPB2Eq5equalGsE(self, other) {
  if (self === undefined) {
    return other === undefined;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === undefined) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _x === _y;
    }
  }
}
function _M0IPC15error5ErrorPB4Show10to__string(self) {
  return _M0FP15Error10to__string(self);
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0MPC16double6Double5trunc(_tmp) {
  return Math.trunc(_tmp);
}
function _M0MPC16double6Double4ceil(_tmp) {
  return Math.ceil(_tmp);
}
function _M0MPC16double6Double5floor(_tmp) {
  return Math.floor(_tmp);
}
function _M0MPC16double6Double5round(_tmp) {
  return Math.round(_tmp);
}
function _M0MPC15array12MutArrayView4swapGlE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView4swapGdE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGlE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGlE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView5sliceGdE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGdE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView14rev__in__placeGlE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MPC15array12MutArrayView14rev__in__placeGdE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp = len;
  let _tmp$2 = 0;
  while (true) {
    const len$2 = _tmp;
    const limit = _tmp$2;
    if (len$2 > 0) {
      _tmp = len$2 / 2 | 0;
      _tmp$2 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB23fixed__bubble__sort__byGlE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGlE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB23fixed__bubble__sort__byGdE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGdE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__2S1886GlE(_env, a, b) {
  const swaps = _env._2;
  const cmp = _env._1;
  const arr = _env._0;
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGlE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S1887GlE(_env, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S1886GlE(_env, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1886GlE(_env, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1886GlE(_env, a, b);
}
function _M0FPB24fixed__choose__pivot__byN7sort__2S2006GdE(_env, a, b) {
  const swaps = _env._2;
  const cmp = _env._1;
  const arr = _env._0;
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGdE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S2007GdE(_env, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S2006GdE(_env, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S2006GdE(_env, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S2006GdE(_env, a, b);
}
function _M0FPB24fixed__choose__pivot__byGlE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    const _env = { _0: arr, _1: cmp, _2: swaps };
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S1887GlE(_env, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1887GlE(_env, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1887GlE(_env, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S1887GlE(_env, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGlE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB24fixed__choose__pivot__byGdE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    const _env = { _0: arr, _1: cmp, _2: swaps };
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S2007GdE(_env, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S2007GdE(_env, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S2007GdE(_env, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S2007GdE(_env, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGdE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB21fixed__sift__down__byGlE(arr, index, cmp) {
  const len = arr.end - arr.start | 0;
  let _tmp = index;
  let _tmp$2 = (Math.imul(index, 2) | 0) + 1 | 0;
  while (true) {
    const index$2 = _tmp;
    const child = _tmp$2;
    if (child < len) {
      const child$2 = (child + 1 | 0) < len && cmp(arr.buf[arr.start + child | 0], arr.buf[arr.start + (child + 1 | 0) | 0]) < 0 ? child + 1 | 0 : child;
      if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child$2 | 0]) >= 0) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGlE(arr, index$2, child$2);
      _tmp = child$2;
      _tmp$2 = (Math.imul(child$2, 2) | 0) + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__sift__down__byGdE(arr, index, cmp) {
  const len = arr.end - arr.start | 0;
  let _tmp = index;
  let _tmp$2 = (Math.imul(index, 2) | 0) + 1 | 0;
  while (true) {
    const index$2 = _tmp;
    const child = _tmp$2;
    if (child < len) {
      const child$2 = (child + 1 | 0) < len && cmp(arr.buf[arr.start + child | 0], arr.buf[arr.start + (child + 1 | 0) | 0]) < 0 ? child + 1 | 0 : child;
      if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child$2 | 0]) >= 0) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGdE(arr, index$2, child$2);
      _tmp = child$2;
      _tmp$2 = (Math.imul(child$2, 2) | 0) + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGlE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB21fixed__sift__down__byGlE(arr, i, cmp);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGlE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGlE(_M0MPC15array12MutArrayView5sliceGlE(arr, 0, i), 0, cmp);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGdE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB21fixed__sift__down__byGdE(arr, i, cmp);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGdE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGdE(_M0MPC15array12MutArrayView5sliceGdE(arr, 0, i), 0, cmp);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__partition__byGlE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGlE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGlE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGlE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB20fixed__partition__byGdE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGdE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGdE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGdE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGlE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGlE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGdE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGdE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB22fixed__quick__sort__byGlE(arr, cmp, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB23fixed__bubble__sort__byGlE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGlE(arr$2, cmp);
      return undefined;
    }
    const _bind = _M0FPB24fixed__choose__pivot__byGlE(arr$2, cmp);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGlE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB20fixed__partition__byGlE(arr$2, cmp, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$2 = _Some;
      if (cmp(_p$2, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && cmp(_p$2, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGlE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGlE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGlE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGlE(left, cmp, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGlE(right, cmp, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0FPB22fixed__quick__sort__byGdE(arr, cmp, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB23fixed__bubble__sort__byGdE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGdE(arr$2, cmp);
      return undefined;
    }
    const _bind = _M0FPB24fixed__choose__pivot__byGdE(arr$2, cmp);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGdE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB20fixed__partition__byGdE(arr$2, cmp, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2.$tag === 1) {
      const _Some = pred$2;
      const _p$2 = _Some._0;
      if (cmp(_p$2, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && cmp(_p$2, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGdE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGdE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGdE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGdE(left, cmp, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = new _M0DTPC16option6OptionGdE4Some(arr$2.buf[arr$2.start + _pivot | 0]);
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGdE(right, cmp, new _M0DTPC16option6OptionGdE4Some(arr$2.buf[arr$2.start + _pivot | 0]), limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView8sort__byGlE(self, cmp) {
  _M0FPB22fixed__quick__sort__byGlE(self, cmp, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array12MutArrayView8sort__byGdE(self, cmp) {
  _M0FPB22fixed__quick__sort__byGdE(self, cmp, _M0DTPC16option6OptionGdE4None__, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array8sort__byGlE(self, cmp) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView8sort__byGlE(new _M0TPB12MutArrayViewGlE(self.buf, 0, _bind), cmp);
}
function _M0MPC15array5Array8sort__byGdE(self, cmp) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView8sort__byGdE(new _M0TPB12MutArrayViewGdE(self.buf, 0, _bind), cmp);
}
function _M0MPC15array5Array12unsafe__blitGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP211dsju_2dsudo10moonpromql13YamlTestGroupEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array12unsafe__blitGdE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array4makeGbE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGbE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array4makeGOUiiEE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGOUiiEE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array4copyGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12ExprTestCaseE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(len);
  _M0MPC15array5Array12unsafe__blitGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(arr, 0, self, 0, len);
  return arr;
}
function _M0MPC15array5Array4copyGdE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGdE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGdE(len);
  _M0MPC15array5Array12unsafe__blitGdE(arr, 0, self, 0, len);
  return arr;
}
function _M0IPC15array5ArrayPB2Eq5equalGRP211dsju_2dsudo10moonpromql9LabelPairE(self, other) {
  const self_len = self.len;
  const other_len = other.len;
  if (self_len === other_len) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < self_len) {
        const _p = self.buf[i];
        const _p$2 = other.buf[i];
        if (_p.name === _p$2.name && _p.value === _p$2.value) {
        } else {
          return false;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return true;
      }
    }
  } else {
    return false;
  }
}
function _M0IPC15array5ArrayPB2Eq5equalGsE(self, other) {
  const self_len = self.len;
  const other_len = other.len;
  if (self_len === other_len) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < self_len) {
        if (self.buf[i] === other.buf[i]) {
        } else {
          return false;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return true;
      }
    }
  } else {
    return false;
  }
}
function _M0MPC15array5Array8containsGlE(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (BigInt.asUintN(64, v) === BigInt.asUintN(64, value)) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function _M0MPC15array5Array8containsGRP211dsju_2dsudo10moonpromql12LabelMatcherE(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (_M0IP211dsju_2dsudo10moonpromql12LabelMatcherPB2Eq5equal(v, value)) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function _M0MPC15array5Array8containsGsE(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (v === value) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function _M0FPC14math3sin(_tmp) {
  return Math.sin(_tmp);
}
function _M0FPC14math3cos(_tmp) {
  return Math.cos(_tmp);
}
function _M0FPC14math3tan(_tmp) {
  return Math.tan(_tmp);
}
function _M0FPC14math13math__pow__js(_tmp, _tmp$2) {
  return Math.pow(_tmp, _tmp$2);
}
function _M0FPC14math3pow(base, exponent) {
  if (base === 1) {
    return 1;
  }
  if (base === -1 && (exponent === _M0FPC16double8infinity || exponent === _M0FPC16double13neg__infinity)) {
    return 1;
  }
  return _M0FPC14math13math__pow__js(base, exponent);
}
function _M0FPC14math2ln(_tmp) {
  return Math.log(_tmp);
}
function _M0FPC14math4log2(_tmp) {
  return Math.log2(_tmp);
}
function _M0FPC14math5log10(_tmp) {
  return Math.log10(_tmp);
}
function _M0FPC14math3exp(_tmp) {
  return Math.exp(_tmp);
}
function _M0IP211dsju_2dsudo10moonpromql12LabelMatcherPB2Eq5equal(_x_1967, _x_1968) {
  return _x_1967.name === _x_1968.name && _M0IP211dsju_2dsudo10moonpromql7MatchOpPB2Eq5equal(_x_1967.op, _x_1968.op) && _x_1967.value === _x_1968.value;
}
function _M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(_x_1717, _x_1718) {
  switch (_x_1717.$tag) {
    case 0: {
      const _Ident = _x_1717;
      const _$42$x0_1719 = _Ident._0;
      if (_x_1718.$tag === 0) {
        const _Ident$2 = _x_1718;
        const _$42$y0_1720 = _Ident$2._0;
        return _$42$x0_1719 === _$42$y0_1720;
      } else {
        return false;
      }
    }
    case 1: {
      const _Number = _x_1717;
      const _$42$x0_1721 = _Number._0;
      if (_x_1718.$tag === 1) {
        const _Number$2 = _x_1718;
        const _$42$y0_1722 = _Number$2._0;
        return _$42$x0_1721 === _$42$y0_1722;
      } else {
        return false;
      }
    }
    case 2: {
      const _Duration = _x_1717;
      const _$42$x0_1723 = _Duration._0;
      if (_x_1718.$tag === 2) {
        const _Duration$2 = _x_1718;
        const _$42$y0_1724 = _Duration$2._0;
        return BigInt.asUintN(64, _$42$x0_1723) === BigInt.asUintN(64, _$42$y0_1724);
      } else {
        return false;
      }
    }
    case 3: {
      const _Str = _x_1717;
      const _$42$x0_1725 = _Str._0;
      if (_x_1718.$tag === 3) {
        const _Str$2 = _x_1718;
        const _$42$y0_1726 = _Str$2._0;
        return _$42$x0_1725 === _$42$y0_1726;
      } else {
        return false;
      }
    }
    case 4: {
      if (_x_1718.$tag === 4) {
        return true;
      } else {
        return false;
      }
    }
    case 5: {
      if (_x_1718.$tag === 5) {
        return true;
      } else {
        return false;
      }
    }
    case 6: {
      if (_x_1718.$tag === 6) {
        return true;
      } else {
        return false;
      }
    }
    case 7: {
      if (_x_1718.$tag === 7) {
        return true;
      } else {
        return false;
      }
    }
    case 8: {
      if (_x_1718.$tag === 8) {
        return true;
      } else {
        return false;
      }
    }
    case 9: {
      if (_x_1718.$tag === 9) {
        return true;
      } else {
        return false;
      }
    }
    case 10: {
      if (_x_1718.$tag === 10) {
        return true;
      } else {
        return false;
      }
    }
    case 11: {
      if (_x_1718.$tag === 11) {
        return true;
      } else {
        return false;
      }
    }
    case 12: {
      if (_x_1718.$tag === 12) {
        return true;
      } else {
        return false;
      }
    }
    case 13: {
      if (_x_1718.$tag === 13) {
        return true;
      } else {
        return false;
      }
    }
    case 14: {
      if (_x_1718.$tag === 14) {
        return true;
      } else {
        return false;
      }
    }
    case 15: {
      if (_x_1718.$tag === 15) {
        return true;
      } else {
        return false;
      }
    }
    case 16: {
      if (_x_1718.$tag === 16) {
        return true;
      } else {
        return false;
      }
    }
    case 17: {
      if (_x_1718.$tag === 17) {
        return true;
      } else {
        return false;
      }
    }
    case 18: {
      if (_x_1718.$tag === 18) {
        return true;
      } else {
        return false;
      }
    }
    case 19: {
      if (_x_1718.$tag === 19) {
        return true;
      } else {
        return false;
      }
    }
    case 20: {
      if (_x_1718.$tag === 20) {
        return true;
      } else {
        return false;
      }
    }
    case 21: {
      if (_x_1718.$tag === 21) {
        return true;
      } else {
        return false;
      }
    }
    case 22: {
      if (_x_1718.$tag === 22) {
        return true;
      } else {
        return false;
      }
    }
    case 23: {
      if (_x_1718.$tag === 23) {
        return true;
      } else {
        return false;
      }
    }
    case 24: {
      if (_x_1718.$tag === 24) {
        return true;
      } else {
        return false;
      }
    }
    case 25: {
      if (_x_1718.$tag === 25) {
        return true;
      } else {
        return false;
      }
    }
    case 26: {
      if (_x_1718.$tag === 26) {
        return true;
      } else {
        return false;
      }
    }
    case 27: {
      if (_x_1718.$tag === 27) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_1718.$tag === 28) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP211dsju_2dsudo10moonpromql4CardPB2Eq5equal(_x_1619, _x_1620) {
  switch (_x_1619) {
    case 0: {
      if (_x_1620 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_1620 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_1620 === 2) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_1620 === 3) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP211dsju_2dsudo10moonpromql6LabelsPB2Eq5equal(_x_1613, _x_1614) {
  return _M0IPC15array5ArrayPB2Eq5equalGRP211dsju_2dsudo10moonpromql9LabelPairE(_x_1613.pairs, _x_1614.pairs);
}
function _M0IP211dsju_2dsudo10moonpromql7MatchOpPB2Eq5equal(_x_1607, _x_1608) {
  switch (_x_1607) {
    case 0: {
      if (_x_1608 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_1608 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_1608 === 2) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_1608 === 3) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_x_1589, _x_1590) {
  switch (_x_1589) {
    case 0: {
      if (_x_1590 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_1590 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_1590 === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_1590 === 3) {
        return true;
      } else {
        return false;
      }
    }
    case 4: {
      if (_x_1590 === 4) {
        return true;
      } else {
        return false;
      }
    }
    case 5: {
      if (_x_1590 === 5) {
        return true;
      } else {
        return false;
      }
    }
    case 6: {
      if (_x_1590 === 6) {
        return true;
      } else {
        return false;
      }
    }
    case 7: {
      if (_x_1590 === 7) {
        return true;
      } else {
        return false;
      }
    }
    case 8: {
      if (_x_1590 === 8) {
        return true;
      } else {
        return false;
      }
    }
    case 9: {
      if (_x_1590 === 9) {
        return true;
      } else {
        return false;
      }
    }
    case 10: {
      if (_x_1590 === 10) {
        return true;
      } else {
        return false;
      }
    }
    case 11: {
      if (_x_1590 === 11) {
        return true;
      } else {
        return false;
      }
    }
    case 12: {
      if (_x_1590 === 12) {
        return true;
      } else {
        return false;
      }
    }
    case 13: {
      if (_x_1590 === 13) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_1590 === 14) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP211dsju_2dsudo10moonpromql8GroupingPB2Eq5equal(_x_1551, _x_1552) {
  switch (_x_1551.$tag) {
    case 0: {
      if (_x_1552.$tag === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      const _By = _x_1551;
      const _$42$x0_1553 = _By._0;
      if (_x_1552.$tag === 1) {
        const _By$2 = _x_1552;
        const _$42$y0_1554 = _By$2._0;
        return _M0IPC15array5ArrayPB2Eq5equalGsE(_$42$x0_1553, _$42$y0_1554);
      } else {
        return false;
      }
    }
    default: {
      const _Without = _x_1551;
      const _$42$x0_1555 = _Without._0;
      if (_x_1552.$tag === 2) {
        const _Without$2 = _x_1552;
        const _$42$y0_1556 = _Without$2._0;
        return _M0IPC15array5ArrayPB2Eq5equalGsE(_$42$x0_1555, _$42$y0_1556);
      } else {
        return false;
      }
    }
  }
}
function _M0IP211dsju_2dsudo10moonpromql5AggOpPB2Eq5equal(_x_1541, _x_1542) {
  switch (_x_1541) {
    case 0: {
      if (_x_1542 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_1542 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_1542 === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_1542 === 3) {
        return true;
      } else {
        return false;
      }
    }
    case 4: {
      if (_x_1542 === 4) {
        return true;
      } else {
        return false;
      }
    }
    case 5: {
      if (_x_1542 === 5) {
        return true;
      } else {
        return false;
      }
    }
    case 6: {
      if (_x_1542 === 6) {
        return true;
      } else {
        return false;
      }
    }
    case 7: {
      if (_x_1542 === 7) {
        return true;
      } else {
        return false;
      }
    }
    case 8: {
      if (_x_1542 === 8) {
        return true;
      } else {
        return false;
      }
    }
    case 9: {
      if (_x_1542 === 9) {
        return true;
      } else {
        return false;
      }
    }
    case 10: {
      if (_x_1542 === 10) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_1542 === 11) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0FP211dsju_2dsudo10moonpromql13count__indent(line) {
  const chars = _M0MPC16string6String9to__array(line);
  let i = 0;
  while (true) {
    let _tmp;
    if (i < chars.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp = chars.buf[_bind] === 32;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return i;
}
function _M0FP211dsju_2dsudo10moonpromql20strip__yaml__comment(line) {
  const chars = _M0MPC16string6String9to__array(line);
  let in_single = false;
  let in_double = false;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < chars.len) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      const c = chars.buf[i];
      if (c === 39 && !in_double) {
        in_single = !in_single;
      } else {
        if (c === 34 && !in_single) {
          in_double = !in_double;
        } else {
          if (c === 35 && (!in_single && !in_double)) {
            let _tmp$2;
            if (i === 0) {
              _tmp$2 = true;
            } else {
              let _tmp$3;
              const _bind = i - 1 | 0;
              if (_bind < 0 || _bind >= chars.len) {
                $panic();
              }
              if (chars.buf[_bind] === 32) {
                _tmp$3 = true;
              } else {
                const _bind$2 = i - 1 | 0;
                if (_bind$2 < 0 || _bind$2 >= chars.len) {
                  $panic();
                }
                _tmp$3 = chars.buf[_bind$2] === 9;
              }
              _tmp$2 = _tmp$3;
            }
            if (_tmp$2) {
              const _bind = chars.len;
              const _bind$2 = 0 > _bind ? _bind : 0;
              const _bind$3 = i < 0 ? 0 : i > _bind ? _bind : i;
              return _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$2, _bind$3 > _bind$2 ? _bind$3 : _bind$2));
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return line;
}
function _M0FP211dsju_2dsudo10moonpromql21unquote__yaml__scalar(raw) {
  const s = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined));
  const chars = _M0MPC16string6String9to__array(s);
  const len = chars.len;
  let _tmp;
  if (len >= 2) {
    let _tmp$2;
    let _tmp$3;
    if (0 >= chars.len) {
      $panic();
    }
    if (chars.buf[0] === 34) {
      const _bind = len - 1 | 0;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp$3 = chars.buf[_bind] === 34;
    } else {
      _tmp$3 = false;
    }
    if (_tmp$3) {
      _tmp$2 = true;
    } else {
      let _tmp$4;
      if (0 >= chars.len) {
        $panic();
      }
      if (chars.buf[0] === 39) {
        const _bind = len - 1 | 0;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        _tmp$4 = chars.buf[_bind] === 39;
      } else {
        _tmp$4 = false;
      }
      _tmp$2 = _tmp$4;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    const _bind = len - 1 | 0;
    const _bind$2 = chars.len;
    const _bind$3 = 1 > _bind$2 ? _bind$2 : 1;
    const _bind$4 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
    const inner = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$3, _bind$4 > _bind$3 ? _bind$4 : _bind$3));
    if (0 >= chars.len) {
      $panic();
    }
    if (chars.buf[0] === 34) {
      const ic = _M0MPC16string6String9to__array(inner);
      const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      let i = 0;
      while (true) {
        if (i < ic.len) {
          let _tmp$2;
          const _bind$5 = i;
          if (_bind$5 < 0 || _bind$5 >= ic.len) {
            $panic();
          }
          if (ic.buf[_bind$5] === 92) {
            _tmp$2 = (i + 1 | 0) < ic.len;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            const _bind$6 = i + 1 | 0;
            if (_bind$6 < 0 || _bind$6 >= ic.len) {
              $panic();
            }
            const _bind$7 = ic.buf[_bind$6];
            switch (_bind$7) {
              case 34: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
                break;
              }
              case 92: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 92);
                break;
              }
              case 110: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
                break;
              }
              case 116: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
                break;
              }
              default: {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 92);
                _M0IPB13StringBuilderPB6Logger11write__char(buf, _bind$7);
              }
            }
            i = i + 2 | 0;
          } else {
            const _bind$6 = i;
            if (_bind$6 < 0 || _bind$6 >= ic.len) {
              $panic();
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, ic.buf[_bind$6]);
            i = i + 1 | 0;
          }
          continue;
        } else {
          break;
        }
      }
      return buf.val;
    }
    return inner;
  }
  return s;
}
function _M0FP211dsju_2dsudo10moonpromql9split__kv(line) {
  const chars = _M0MPC16string6String9to__array(line);
  let in_single = false;
  let in_double = false;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < chars.len) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      const c = chars.buf[i];
      if (c === 39 && !in_double) {
        in_single = !in_single;
      } else {
        if (c === 34 && !in_single) {
          in_double = !in_double;
        } else {
          if (c === 58 && (!in_single && !in_double)) {
            let _tmp$2;
            if ((i + 1 | 0) === chars.len) {
              _tmp$2 = true;
            } else {
              let _tmp$3;
              const _bind = i + 1 | 0;
              if (_bind < 0 || _bind >= chars.len) {
                $panic();
              }
              if (chars.buf[_bind] === 32) {
                _tmp$3 = true;
              } else {
                const _bind$2 = i + 1 | 0;
                if (_bind$2 < 0 || _bind$2 >= chars.len) {
                  $panic();
                }
                _tmp$3 = chars.buf[_bind$2] === 9;
              }
              _tmp$2 = _tmp$3;
            }
            if (_tmp$2) {
              const _bind = chars.len;
              const _bind$2 = 0 > _bind ? _bind : 0;
              const _bind$3 = i < 0 ? 0 : i > _bind ? _bind : i;
              const key = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$2, _bind$3 > _bind$2 ? _bind$3 : _bind$2)), undefined));
              let val;
              if ((i + 1 | 0) < chars.len) {
                const _bind$4 = i + 1 | 0;
                const _bind$5 = chars.len;
                const _bind$6 = _bind$4 < 0 ? 0 : _bind$4 > _bind$5 ? _bind$5 : _bind$4;
                val = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$6, _bind$5)), undefined));
              } else {
                val = "";
              }
              return { _0: key, _1: val };
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP211dsju_2dsudo10moonpromql12split__lines(text) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const chars = _M0MPC16string6String9to__array(text);
  let start = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < chars.len) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      if (chars.buf[i] === 10) {
        let end;
        let _tmp$2;
        if (i > start) {
          const _bind = i - 1 | 0;
          if (_bind < 0 || _bind >= chars.len) {
            $panic();
          }
          _tmp$2 = chars.buf[_bind] === 13;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          end = i - 1 | 0;
        } else {
          end = i;
        }
        const _bind = start;
        const _bind$2 = chars.len;
        const _bind$3 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
        const _bind$4 = end < 0 ? 0 : end > _bind$2 ? _bind$2 : end;
        _M0MPC15array5Array4pushGlE(out, _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$3, _bind$4 > _bind$3 ? _bind$4 : _bind$3)));
        start = i + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (start <= chars.len) {
    let end;
    let _tmp$2;
    if (chars.len > start) {
      const _bind = chars.len - 1 | 0;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp$2 = chars.buf[_bind] === 13;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      end = chars.len - 1 | 0;
    } else {
      end = chars.len;
    }
    const _bind = start;
    const _bind$2 = chars.len;
    const _bind$3 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
    const _bind$4 = end < 0 ? 0 : end > _bind$2 ? _bind$2 : end;
    _M0MPC15array5Array4pushGlE(out, _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$3, _bind$4 > _bind$3 ? _bind$4 : _bind$3)));
  }
  return out;
}
function _M0FP211dsju_2dsudo10moonpromql25parse__inline__label__map(raw) {
  const s = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined));
  const chars = _M0MPC16string6String9to__array(s);
  let _tmp;
  if (chars.len < 2) {
    _tmp = true;
  } else {
    let _tmp$2;
    if (0 >= chars.len) {
      $panic();
    }
    if (chars.buf[0] !== 123) {
      _tmp$2 = true;
    } else {
      const _bind = chars.len - 1 | 0;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp$2 = chars.buf[_bind] !== 125;
    }
    _tmp = _tmp$2;
  }
  if (_tmp) {
    return new _M0TPB5ArrayGUssEE([], 0);
  }
  const _bind = chars.len - 1 | 0;
  const _bind$2 = chars.len;
  const _bind$3 = 1 > _bind$2 ? _bind$2 : 1;
  const _bind$4 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
  const inner = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$3, _bind$4 > _bind$3 ? _bind$4 : _bind$3));
  const out = new _M0TPB5ArrayGUssEE([], 0);
  const parts = new _M0TPB5ArrayGsE([], 0);
  const ic = _M0MPC16string6String9to__array(inner);
  let start = 0;
  let in_q = false;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < ic.len) {
      let _tmp$3;
      if (i < 0 || i >= ic.len) {
        $panic();
      }
      if (ic.buf[i] === 34) {
        _tmp$3 = true;
      } else {
        if (i < 0 || i >= ic.len) {
          $panic();
        }
        _tmp$3 = ic.buf[i] === 39;
      }
      if (_tmp$3) {
        in_q = !in_q;
      } else {
        let _tmp$4;
        if (i < 0 || i >= ic.len) {
          $panic();
        }
        if (ic.buf[i] === 44) {
          _tmp$4 = !in_q;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          const _bind$5 = start;
          const _bind$6 = ic.len;
          const _bind$7 = _bind$5 < 0 ? 0 : _bind$5 > _bind$6 ? _bind$6 : _bind$5;
          const _bind$8 = i < 0 ? 0 : i > _bind$6 ? _bind$6 : i;
          _M0MPC15array5Array4pushGlE(parts, _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(ic.buf, _bind$7, _bind$8 > _bind$7 ? _bind$8 : _bind$7)));
          start = i + 1 | 0;
        }
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (start < ic.len) {
    const _bind$5 = start;
    const _bind$6 = ic.len;
    const _bind$7 = _bind$5 < 0 ? 0 : _bind$5 > _bind$6 ? _bind$6 : _bind$5;
    _M0MPC15array5Array4pushGlE(parts, _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(ic.buf, _bind$7, _bind$6)));
  }
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < parts.len) {
      if (i < 0 || i >= parts.len) {
        $panic();
      }
      const _bind$5 = _M0FP211dsju_2dsudo10moonpromql9split__kv(parts.buf[i]);
      if (_bind$5 === undefined) {
      } else {
        const _Some = _bind$5;
        const _x = _Some;
        const _k = _x._0;
        const _v = _x._1;
        _M0MPC15array5Array4pushGlE(out, { _0: _M0FP211dsju_2dsudo10moonpromql21unquote__yaml__scalar(_k), _1: _M0FP211dsju_2dsudo10moonpromql21unquote__yaml__scalar(_v) });
      }
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP211dsju_2dsudo10moonpromql21parse__duration__unit(chars, idx) {
  if (idx >= chars.len) {
    return undefined;
  }
  if (idx < 0 || idx >= chars.len) {
    $panic();
  }
  const c = chars.buf[idx];
  let _tmp;
  if (c === 109) {
    let _tmp$2;
    if ((idx + 1 | 0) < chars.len) {
      const _bind = idx + 1 | 0;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp$2 = chars.buf[_bind] === 115;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN6constrS2763;
  }
  switch (c) {
    case 115: {
      return _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN6constrS2765;
    }
    case 109: {
      return _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN6constrS2767;
    }
    case 104: {
      return _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN6constrS2769;
    }
    case 100: {
      return _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN6constrS2771;
    }
    case 119: {
      return _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN6constrS2773;
    }
    case 121: {
      return _M0FP211dsju_2dsudo10moonpromql21parse__duration__unitN6constrS2775;
    }
    default: {
      return undefined;
    }
  }
}
function _M0FP211dsju_2dsudo10moonpromql20parse__duration__str(s) {
  const chars = _M0MPC16string6String9to__array(s);
  const len = chars.len;
  if (len === 0) {
    return new _M0DTPC16result6ResultGlRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(0, "empty duration"));
  }
  let i = 0;
  let neg = false;
  if (0 >= chars.len) {
    $panic();
  }
  if (chars.buf[0] === 45) {
    neg = true;
    i = 1;
  } else {
    if (0 >= chars.len) {
      $panic();
    }
    if (chars.buf[0] === 43) {
      i = 1;
    }
  }
  let total = 0n;
  let matched = false;
  while (true) {
    if (i < len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const _p = chars.buf[_bind];
      if (!(_p >= 48 && _p <= 57)) {
        return new _M0DTPC16result6ResultGlRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(i, "expected digit in duration"));
      }
      let val = 0n;
      while (true) {
        let _tmp;
        if (i < len) {
          const _bind$2 = i;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          const _p$2 = chars.buf[_bind$2];
          _tmp = _p$2 >= 48 && _p$2 <= 57;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          const _tmp$2 = BigInt.asUintN(64, val * 10n);
          const _bind$2 = i;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          val = BigInt.asUintN(64, _tmp$2 + BigInt.asUintN(64, BigInt(chars.buf[_bind$2] - 48 | 0)));
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$2 = _M0FP211dsju_2dsudo10moonpromql21parse__duration__unit(chars, i);
      if (_bind$2 === undefined) {
        return new _M0DTPC16result6ResultGlRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(i, "invalid duration unit"));
      } else {
        const _Some = _bind$2;
        const _x = _Some;
        const _mult = _x._0;
        const _step = _x._1;
        total = BigInt.asUintN(64, total + BigInt.asUintN(64, val * _mult));
        i = i + _step | 0;
        matched = true;
      }
      continue;
    } else {
      break;
    }
  }
  if (!matched) {
    return new _M0DTPC16result6ResultGlRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(0, "invalid duration"));
  }
  return new _M0DTPC16result6ResultGlRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(neg ? BigInt.asUintN(64, -total) : total);
}
function _M0FP211dsju_2dsudo10moonpromql16to__lower__ascii(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char >= 65 && _decoded_char <= 90) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP211dsju_2dsudo10moonpromql17parse__float__str(s, pos) {
  const lower = _M0FP211dsju_2dsudo10moonpromql16to__lower__ascii(s);
  if (lower === "inf" || lower === "+inf") {
    return new _M0DTPC16result6ResultGdRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(1 / 0);
  }
  if (lower === "-inf") {
    return new _M0DTPC16result6ResultGdRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(-1 / 0);
  }
  if (lower === "nan") {
    return new _M0DTPC16result6ResultGdRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(0 / 0);
  }
  if (_M0MPC16string6String11has__prefix(lower, _M0FP211dsju_2dsudo10moonpromql17parse__float__strN6recordS2808)) {
    const chars = _M0MPC16string6String9to__array(lower);
    let acc = 0n;
    let _tmp = 2;
    while (true) {
      const i = _tmp;
      if (i < chars.len) {
        if (i < 0 || i >= chars.len) {
          $panic();
        }
        const c = chars.buf[i];
        const d = c >= 48 && c <= 57 ? c - 48 | 0 : (c - 97 | 0) + 10 | 0;
        acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 16n) + BigInt.asUintN(64, BigInt(d)));
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGdRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok($f64_convert_i64(BigInt.asIntN(64, acc)));
  }
  const chars = _M0MPC16string6String9to__array(lower);
  const len = chars.len;
  if (len === 0) {
    return new _M0DTPC16result6ResultGdRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(pos, "empty number literal"));
  }
  let i = 0;
  let neg = false;
  const _bind = i;
  if (_bind < 0 || _bind >= chars.len) {
    $panic();
  }
  if (chars.buf[_bind] === 45) {
    neg = true;
    i = i + 1 | 0;
  } else {
    const _bind$2 = i;
    if (_bind$2 < 0 || _bind$2 >= chars.len) {
      $panic();
    }
    if (chars.buf[_bind$2] === 43) {
      i = i + 1 | 0;
    }
  }
  let int_part = 0;
  let has_digits = false;
  while (true) {
    let _tmp;
    if (i < len) {
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= chars.len) {
        $panic();
      }
      const _p = chars.buf[_bind$2];
      _tmp = _p >= 48 && _p <= 57;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      const _tmp$2 = int_part * 10;
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= chars.len) {
        $panic();
      }
      int_part = _tmp$2 + ((chars.buf[_bind$2] - 48 | 0) + 0);
      has_digits = true;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let frac_part = 0;
  let frac_div = 1;
  let _tmp;
  if (i < len) {
    const _bind$2 = i;
    if (_bind$2 < 0 || _bind$2 >= chars.len) {
      $panic();
    }
    _tmp = chars.buf[_bind$2] === 46;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    i = i + 1 | 0;
    while (true) {
      let _tmp$2;
      if (i < len) {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        const _p = chars.buf[_bind$2];
        _tmp$2 = _p >= 48 && _p <= 57;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        const _tmp$3 = frac_part * 10;
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        frac_part = _tmp$3 + ((chars.buf[_bind$2] - 48 | 0) + 0);
        frac_div = frac_div * 10;
        has_digits = true;
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  if (!has_digits) {
    return new _M0DTPC16result6ResultGdRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(pos, `invalid number literal: ${s}`));
  }
  let exp_val = 0;
  let _tmp$2;
  if (i < len) {
    const _bind$2 = i;
    if (_bind$2 < 0 || _bind$2 >= chars.len) {
      $panic();
    }
    _tmp$2 = chars.buf[_bind$2] === 101;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    i = i + 1 | 0;
    let exp_neg = false;
    let _tmp$3;
    if (i < len) {
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= chars.len) {
        $panic();
      }
      _tmp$3 = chars.buf[_bind$2] === 45;
    } else {
      _tmp$3 = false;
    }
    if (_tmp$3) {
      exp_neg = true;
      i = i + 1 | 0;
    } else {
      let _tmp$4;
      if (i < len) {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        _tmp$4 = chars.buf[_bind$2] === 43;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        i = i + 1 | 0;
      }
    }
    let has_exp = false;
    while (true) {
      let _tmp$4;
      if (i < len) {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        const _p = chars.buf[_bind$2];
        _tmp$4 = _p >= 48 && _p <= 57;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        const _tmp$5 = Math.imul(exp_val, 10) | 0;
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        exp_val = _tmp$5 + (chars.buf[_bind$2] - 48 | 0) | 0;
        has_exp = true;
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (!has_exp) {
      return new _M0DTPC16result6ResultGdRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(pos, `invalid exponent in number literal: ${s}`));
    }
    if (exp_neg) {
      exp_val = -exp_val | 0;
    }
  }
  if (i !== len) {
    return new _M0DTPC16result6ResultGdRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(pos, `invalid number literal: ${s}`));
  }
  let val = int_part + frac_part / frac_div;
  if (exp_val !== 0) {
    val = val * _M0FPC14math3pow(10, exp_val + 0);
  }
  return new _M0DTPC16result6ResultGdRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(neg ? -val : val);
}
function _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN11flush__ruleS2845(_env) {
  const cur_alert = _env._7;
  const alert_rules = _env._6;
  const cur_expr = _env._5;
  const cur_annotations = _env._4;
  const cur_record = _env._3;
  const cur_for_ms = _env._2;
  const recording_rules = _env._1;
  const cur_labels = _env._0;
  let _tmp;
  const _p = cur_record.val;
  const _p$2 = "";
  if (!(_p === _p$2)) {
    const _p$3 = cur_expr.val;
    const _p$4 = "";
    _tmp = !(_p$3 === _p$4);
  } else {
    _tmp = false;
  }
  if (_tmp) {
    _M0MPC15array5Array4pushGlE(recording_rules, new _M0TP211dsju_2dsudo10moonpromql13RecordingRule(cur_record.val, cur_expr.val, _M0MPC15array5Array4copyGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(cur_labels.val)));
  } else {
    let _tmp$2;
    const _p$3 = cur_alert.val;
    const _p$4 = "";
    if (!(_p$3 === _p$4)) {
      const _p$5 = cur_expr.val;
      const _p$6 = "";
      _tmp$2 = !(_p$5 === _p$6);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _M0MPC15array5Array4pushGlE(alert_rules, new _M0TP211dsju_2dsudo10moonpromql9AlertRule(cur_alert.val, cur_expr.val, cur_for_ms.val, _M0MPC15array5Array4copyGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(cur_labels.val), _M0MPC15array5Array4copyGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(cur_annotations.val)));
    }
  }
  cur_record.val = "";
  cur_alert.val = "";
  cur_expr.val = "";
  cur_for_ms.val = 0n;
  cur_labels.val = new _M0TPB5ArrayGUssEE([], 0);
  cur_annotations.val = new _M0TPB5ArrayGUssEE([], 0);
}
function _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN13flush__seriesS2846(_env) {
  const cur_tg_series = _env._4;
  const cur_tg_active = _env._3;
  const cur_values = _env._2;
  const cur_series = _env._1;
  const cur_has_values = _env._0;
  let _tmp;
  const _p = cur_series.val;
  const _p$2 = "";
  if (!(_p === _p$2)) {
    _tmp = cur_has_values.val;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    cur_tg_active.val = true;
    _M0MPC15array5Array4pushGlE(cur_tg_series.val, `${cur_series.val} ${cur_values.val}`);
  }
  cur_series.val = "";
  cur_values.val = "";
  cur_has_values.val = false;
}
function _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN13flush__sampleS2847(_env) {
  const cur_exp_samples = _env._4;
  const cur_sample_val = _env._3;
  const cur_sample_labels = _env._2;
  const cur_sample_has_val = _env._1;
  const cur_sample_has_labels = _env._0;
  if (cur_sample_has_labels.val && cur_sample_has_val.val) {
    _M0MPC15array5Array4pushGlE(cur_exp_samples.val, new _M0TP211dsju_2dsudo10moonpromql14ExpectedSample(cur_sample_labels.val, cur_sample_val.val));
  }
  cur_sample_labels.val = "";
  cur_sample_has_labels.val = false;
  cur_sample_has_val.val = false;
  cur_sample_val.val = 0;
}
function _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN17flush__expr__testS2848(_env) {
  const cur_test_expr = _env._5;
  const cur_exp_samples = _env._4;
  const _env$2 = _env._3;
  const cur_tg_expr_tests = _env._2;
  const cur_tg_active = _env._1;
  const cur_test_time = _env._0;
  _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN13flush__sampleS2847(_env$2);
  const _p = cur_test_expr.val;
  const _p$2 = "";
  if (!(_p === _p$2)) {
    cur_tg_active.val = true;
    _M0MPC15array5Array4pushGlE(cur_tg_expr_tests.val, new _M0TP211dsju_2dsudo10moonpromql12ExprTestCase(cur_test_expr.val, cur_test_time.val, _M0MPC15array5Array4copyGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(cur_exp_samples.val), 1e-005));
  }
  cur_test_expr.val = "";
  cur_test_time.val = 0n;
  cur_exp_samples.val = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql14ExpectedSampleE([], 0);
}
function _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN28flush__expected__alert__itemS2849(_env) {
  const cur_ea_open = _env._3;
  const cur_ea_labels = _env._2;
  const cur_exp_alerts = _env._1;
  const cur_ea_annotations = _env._0;
  if (cur_ea_open.val) {
    _M0MPC15array5Array4pushGlE(cur_exp_alerts.val, new _M0TP211dsju_2dsudo10moonpromql17YamlExpectedAlert(_M0MPC15array5Array4copyGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(cur_ea_labels.val), _M0MPC15array5Array4copyGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(cur_ea_annotations.val)));
  }
  cur_ea_open.val = false;
  cur_ea_labels.val = new _M0TPB5ArrayGUssEE([], 0);
  cur_ea_annotations.val = new _M0TPB5ArrayGUssEE([], 0);
}
function _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN18flush__alert__testS2850(_env) {
  const cur_tg_alert_tests = _env._5;
  const cur_exp_alerts = _env._4;
  const cur_tg_active = _env._3;
  const cur_at_time = _env._2;
  const _env$2 = _env._1;
  const cur_at_name = _env._0;
  _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN28flush__expected__alert__itemS2849(_env$2);
  const _p = cur_at_name.val;
  const _p$2 = "";
  if (!(_p === _p$2)) {
    cur_tg_active.val = true;
    const flat_labels = new _M0TPB5ArrayGUssEE([], 0);
    let _tmp = 0;
    while (true) {
      const k = _tmp;
      if (k < cur_exp_alerts.val.len) {
        const _bind = cur_exp_alerts.val;
        if (k < 0 || k >= _bind.len) {
          $panic();
        }
        const lbls = _bind.buf[k].exp_labels;
        let _tmp$2 = 0;
        while (true) {
          const m = _tmp$2;
          if (m < lbls.len) {
            if (m < 0 || m >= lbls.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGlE(flat_labels, lbls.buf[m]);
            _tmp$2 = m + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp = k + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC15array5Array4pushGlE(cur_tg_alert_tests.val, new _M0TP211dsju_2dsudo10moonpromql20YamlAlertExpectation(cur_at_name.val, cur_at_time.val, cur_exp_alerts.val.len, flat_labels, _M0MPC15array5Array4copyGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(cur_exp_alerts.val)));
  }
  cur_at_name.val = "";
  cur_at_time.val = 0n;
  cur_exp_alerts.val = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql17YamlExpectedAlertE([], 0);
}
function _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN21flush__section__itemsS2851(_env) {
  const _env$2 = _env._3;
  const _env$3 = _env._2;
  const _env$4 = _env._1;
  const _env$5 = _env._0;
  _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN11flush__ruleS2845(_env$5);
  _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN13flush__seriesS2846(_env$2);
  _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN17flush__expr__testS2848(_env$4);
  _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN18flush__alert__testS2850(_env$3);
}
function _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN18flush__test__groupS2852(_env) {
  const cur_tg_alert_tests = _env._9;
  const cur_tg_has_interval = _env._8;
  const cur_tg_series = _env._7;
  const cur_tg_name = _env._6;
  const cur_tg_expr_tests = _env._5;
  const test_groups = _env._4;
  const cur_tg_active = _env._3;
  const _env$2 = _env._2;
  const cur_tg_interval_ms = _env._1;
  const eval_interval_ms = _env._0;
  _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN21flush__section__itemsS2851(_env$2);
  if (cur_tg_active.val || (cur_tg_series.val.len > 0 || (cur_tg_expr_tests.val.len > 0 || cur_tg_alert_tests.val.len > 0))) {
    const eff_interval = cur_tg_has_interval.val ? cur_tg_interval_ms.val : eval_interval_ms.val;
    let gname;
    const _p = cur_tg_name.val;
    const _p$2 = "";
    if (!(_p === _p$2)) {
      gname = cur_tg_name.val;
    } else {
      gname = `group_${_M0MPC13int3Int18to__string_2einner(test_groups.len + 1 | 0, 10)}`;
    }
    _M0MPC15array5Array4pushGlE(test_groups, new _M0TP211dsju_2dsudo10moonpromql13YamlTestGroup(gname, eff_interval, _M0MPC15array5Array4copyGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(cur_tg_series.val), _M0MPC15array5Array4copyGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(cur_tg_expr_tests.val), _M0MPC15array5Array4copyGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(cur_tg_alert_tests.val)));
  }
  cur_tg_active.val = false;
  cur_tg_name.val = "";
  cur_tg_has_interval.val = false;
  cur_tg_interval_ms.val = eval_interval_ms.val;
  cur_tg_series.val = new _M0TPB5ArrayGsE([], 0);
  cur_tg_expr_tests.val = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12ExprTestCaseE([], 0);
  cur_tg_alert_tests.val = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql20YamlAlertExpectationE([], 0);
}
function _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yaml(yaml_text) {
  const raw_lines = _M0FP211dsju_2dsudo10moonpromql12split__lines(yaml_text);
  const lines = new _M0TPB5ArrayGUisEE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < raw_lines.len) {
      if (i < 0 || i >= raw_lines.len) {
        $panic();
      }
      const cleaned = _M0FP211dsju_2dsudo10moonpromql20strip__yaml__comment(raw_lines.buf[i]);
      const trimmed = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(cleaned, undefined));
      const _p = "";
      if (!(trimmed === _p)) {
        _M0MPC15array5Array4pushGlE(lines, { _0: _M0FP211dsju_2dsudo10moonpromql13count__indent(cleaned), _1: trimmed });
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const eval_interval_ms = new _M0TPB8MutLocalGlE(60000n);
  const recording_rules = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql13RecordingRuleE([], 0);
  const alert_rules = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql9AlertRuleE([], 0);
  const test_groups = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql13YamlTestGroupE([], 0);
  let in_tests = false;
  let tests_item_indent = -1;
  let section = "";
  let sub_map = "";
  let sub_map_indent = 0;
  const cur_tg_active = new _M0TPB8MutLocalGbE(false);
  const cur_tg_name = new _M0TPB8MutLocalGsE("");
  const cur_tg_has_interval = new _M0TPB8MutLocalGbE(false);
  const cur_tg_interval_ms = new _M0TPB8MutLocalGlE(60000n);
  const cur_tg_series = new _M0TPB8MutLocalGRPB5ArrayGsEE(new _M0TPB5ArrayGsE([], 0));
  const cur_tg_expr_tests = new _M0TPB8MutLocalGRPB5ArrayGRP211dsju_2dsudo10moonpromql12ExprTestCaseEE(new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12ExprTestCaseE([], 0));
  const cur_tg_alert_tests = new _M0TPB8MutLocalGRPB5ArrayGRP211dsju_2dsudo10moonpromql20YamlAlertExpectationEE(new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql20YamlAlertExpectationE([], 0));
  const cur_record = new _M0TPB8MutLocalGsE("");
  const cur_alert = new _M0TPB8MutLocalGsE("");
  const cur_expr = new _M0TPB8MutLocalGsE("");
  const cur_for_ms = new _M0TPB8MutLocalGlE(0n);
  const cur_labels = new _M0TPB8MutLocalGRPB5ArrayGUssEEE(new _M0TPB5ArrayGUssEE([], 0));
  const cur_annotations = new _M0TPB8MutLocalGRPB5ArrayGUssEEE(new _M0TPB5ArrayGUssEE([], 0));
  const cur_series = new _M0TPB8MutLocalGsE("");
  const cur_values = new _M0TPB8MutLocalGsE("");
  const cur_has_values = new _M0TPB8MutLocalGbE(false);
  const cur_test_expr = new _M0TPB8MutLocalGsE("");
  const cur_test_time = new _M0TPB8MutLocalGlE(0n);
  const cur_exp_samples = new _M0TPB8MutLocalGRPB5ArrayGRP211dsju_2dsudo10moonpromql14ExpectedSampleEE(new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql14ExpectedSampleE([], 0));
  const cur_sample_labels = new _M0TPB8MutLocalGsE("");
  const cur_sample_has_labels = new _M0TPB8MutLocalGbE(false);
  const cur_sample_has_val = new _M0TPB8MutLocalGbE(false);
  const cur_sample_val = new _M0TPB8MutLocalGdE(0);
  const cur_at_time = new _M0TPB8MutLocalGlE(0n);
  const cur_at_name = new _M0TPB8MutLocalGsE("");
  const cur_exp_alerts = new _M0TPB8MutLocalGRPB5ArrayGRP211dsju_2dsudo10moonpromql17YamlExpectedAlertEE(new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql17YamlExpectedAlertE([], 0));
  const cur_ea_open = new _M0TPB8MutLocalGbE(false);
  const cur_ea_labels = new _M0TPB8MutLocalGRPB5ArrayGUssEEE(new _M0TPB5ArrayGUssEE([], 0));
  const cur_ea_annotations = new _M0TPB8MutLocalGRPB5ArrayGUssEEE(new _M0TPB5ArrayGUssEE([], 0));
  const _env = { _0: cur_labels, _1: recording_rules, _2: cur_for_ms, _3: cur_record, _4: cur_annotations, _5: cur_expr, _6: alert_rules, _7: cur_alert };
  const _env$2 = { _0: cur_has_values, _1: cur_series, _2: cur_values, _3: cur_tg_active, _4: cur_tg_series };
  const _env$3 = { _0: cur_sample_has_labels, _1: cur_sample_has_val, _2: cur_sample_labels, _3: cur_sample_val, _4: cur_exp_samples };
  const _env$4 = { _0: cur_test_time, _1: cur_tg_active, _2: cur_tg_expr_tests, _3: _env$3, _4: cur_exp_samples, _5: cur_test_expr };
  const _env$5 = { _0: cur_ea_annotations, _1: cur_exp_alerts, _2: cur_ea_labels, _3: cur_ea_open };
  const _env$6 = { _0: cur_at_name, _1: _env$5, _2: cur_at_time, _3: cur_tg_active, _4: cur_exp_alerts, _5: cur_tg_alert_tests };
  const _env$7 = { _0: _env, _1: _env$4, _2: _env$6, _3: _env$2 };
  const _env$8 = { _0: eval_interval_ms, _1: cur_tg_interval_ms, _2: _env$7, _3: cur_tg_active, _4: test_groups, _5: cur_tg_expr_tests, _6: cur_tg_name, _7: cur_tg_series, _8: cur_tg_has_interval, _9: cur_tg_alert_tests };
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < lines.len) {
      _L: {
        if (i < 0 || i >= lines.len) {
          $panic();
        }
        const _bind = lines.buf[i];
        const _indent = _bind._0;
        const _text = _bind._1;
        let _tmp$3;
        const _p = sub_map;
        const _p$2 = "";
        if (!(_p === _p$2)) {
          _tmp$3 = _indent <= sub_map_indent;
        } else {
          _tmp$3 = false;
        }
        if (_tmp$3) {
          sub_map = "";
        }
        let _tmp$4;
        const _p$3 = sub_map;
        const _p$4 = "";
        if (!(_p$3 === _p$4)) {
          _tmp$4 = !_M0MPC16string6String11has__prefix(_text, _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN6recordS2853);
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          const _bind$2 = _M0FP211dsju_2dsudo10moonpromql9split__kv(_text);
          if (_bind$2 === undefined) {
          } else {
            const _Some = _bind$2;
            const _x = _Some;
            const _k = _x._0;
            const _v = _x._1;
            const pair = { _0: _M0FP211dsju_2dsudo10moonpromql21unquote__yaml__scalar(_k), _1: _M0FP211dsju_2dsudo10moonpromql21unquote__yaml__scalar(_v) };
            if (sub_map === "labels") {
              _M0MPC15array5Array4pushGlE(cur_labels.val, pair);
            } else {
              if (sub_map === "annotations") {
                _M0MPC15array5Array4pushGlE(cur_annotations.val, pair);
              } else {
                if (sub_map === "exp_labels") {
                  _M0MPC15array5Array4pushGlE(cur_ea_labels.val, pair);
                } else {
                  if (sub_map === "exp_annotations") {
                    _M0MPC15array5Array4pushGlE(cur_ea_annotations.val, pair);
                  }
                }
              }
            }
            break _L;
          }
        }
        const is_item = _M0MPC16string6String11has__prefix(_text, _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN6recordS2854);
        let body;
        if (is_item) {
          const _bind$2 = _M0MPC16string6String9to__array(_text);
          const _bind$3 = _bind$2.len;
          const _bind$4 = 2 > _bind$3 ? _bind$3 : 2;
          body = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(_bind$2.buf, _bind$4, _bind$3)), undefined));
        } else {
          body = _text;
        }
        const _bind$2 = _M0FP211dsju_2dsudo10moonpromql9split__kv(body);
        if (_bind$2 === undefined) {
        } else {
          const _Some = _bind$2;
          const _x = _Some;
          const _key = _x._0;
          const _raw_val = _x._1;
          const val = _M0FP211dsju_2dsudo10moonpromql21unquote__yaml__scalar(_raw_val);
          if (_key === "evaluation_interval" && _indent === 0) {
            const _bind$3 = _M0FP211dsju_2dsudo10moonpromql20parse__duration__str(val);
            let _tmp$5;
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              _tmp$5 = _ok._0;
            } else {
              return _bind$3;
            }
            eval_interval_ms.val = _tmp$5;
            break _L;
          }
          if (_key === "groups" && _indent === 0) {
            _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN18flush__test__groupS2852(_env$8);
            in_tests = false;
            section = "";
            break _L;
          }
          if (_key === "tests" && _indent === 0) {
            _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN21flush__section__itemsS2851(_env$7);
            in_tests = true;
            tests_item_indent = -1;
            section = "";
            break _L;
          }
          if (_key === "rule_files" && _indent === 0) {
            break _L;
          }
          if (in_tests && (is_item && (_key === "interval" || (_key === "name" || (_key === "input_series" || (_key === "promql_expr_test" || _key === "alert_rule_test")))))) {
            if (tests_item_indent === -1) {
              tests_item_indent = _indent;
            }
            if (_indent === tests_item_indent) {
              _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN18flush__test__groupS2852(_env$8);
              cur_tg_active.val = true;
              section = "";
            }
          }
          if (_key === "interval") {
            if (in_tests) {
              cur_tg_has_interval.val = true;
              const _bind$3 = _M0FP211dsju_2dsudo10moonpromql20parse__duration__str(val);
              let _tmp$5;
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _tmp$5 = _ok._0;
              } else {
                return _bind$3;
              }
              cur_tg_interval_ms.val = _tmp$5;
              cur_tg_active.val = true;
            }
            break _L;
          }
          if (in_tests && (_key === "name" && (section === "" || is_item && _indent === tests_item_indent))) {
            cur_tg_name.val = val;
            cur_tg_active.val = true;
            break _L;
          }
          if (_key === "rules" && val === "") {
            _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN21flush__section__itemsS2851(_env$7);
            section = "rules";
            break _L;
          }
          if (_key === "input_series" && val === "") {
            _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN21flush__section__itemsS2851(_env$7);
            section = "input_series";
            cur_tg_active.val = true;
            break _L;
          }
          if (_key === "promql_expr_test" && val === "") {
            _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN21flush__section__itemsS2851(_env$7);
            section = "promql_expr_test";
            cur_tg_active.val = true;
            break _L;
          }
          if (_key === "alert_rule_test" && val === "") {
            _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN21flush__section__itemsS2851(_env$7);
            section = "alert_rule_test";
            cur_tg_active.val = true;
            break _L;
          }
          if (section === "rules") {
            if (is_item) {
              _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN11flush__ruleS2845(_env);
            }
            if (_key === "record") {
              cur_record.val = val;
            } else {
              if (_key === "alert") {
                cur_alert.val = val;
              } else {
                if (_key === "expr") {
                  cur_expr.val = val;
                } else {
                  if (_key === "for") {
                    const _bind$3 = _M0FP211dsju_2dsudo10moonpromql20parse__duration__str(val);
                    let _tmp$5;
                    if (_bind$3.$tag === 1) {
                      const _ok = _bind$3;
                      _tmp$5 = _ok._0;
                    } else {
                      return _bind$3;
                    }
                    cur_for_ms.val = _tmp$5;
                  } else {
                    if (_key === "labels") {
                      if (val === "") {
                        sub_map = "labels";
                        sub_map_indent = is_item ? _indent + 2 | 0 : _indent;
                      } else {
                        cur_labels.val = _M0FP211dsju_2dsudo10moonpromql25parse__inline__label__map(val);
                      }
                    } else {
                      if (_key === "annotations") {
                        if (val === "") {
                          sub_map = "annotations";
                          sub_map_indent = is_item ? _indent + 2 | 0 : _indent;
                        } else {
                          cur_annotations.val = _M0FP211dsju_2dsudo10moonpromql25parse__inline__label__map(val);
                        }
                      }
                    }
                  }
                }
              }
            }
          } else {
            if (section === "input_series") {
              if (is_item) {
                _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN13flush__seriesS2846(_env$2);
              }
              if (_key === "series") {
                cur_series.val = val;
              } else {
                if (_key === "values") {
                  cur_values.val = val;
                  cur_has_values.val = true;
                }
              }
            } else {
              if (section === "promql_expr_test") {
                if (_key === "exp_samples" && (val === "" || val === "[]")) {
                  break _L;
                }
                if (_key === "expr" || _key === "eval_time") {
                  if (is_item) {
                    _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN17flush__expr__testS2848(_env$4);
                  }
                  if (_key === "expr") {
                    cur_test_expr.val = val;
                  } else {
                    const _bind$3 = _M0FP211dsju_2dsudo10moonpromql20parse__duration__str(val);
                    let _tmp$5;
                    if (_bind$3.$tag === 1) {
                      const _ok = _bind$3;
                      _tmp$5 = _ok._0;
                    } else {
                      return _bind$3;
                    }
                    cur_test_time.val = _tmp$5;
                  }
                } else {
                  if (_key === "labels" || _key === "value") {
                    if (is_item) {
                      _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN13flush__sampleS2847(_env$3);
                    }
                    if (_key === "labels") {
                      cur_sample_labels.val = val;
                      cur_sample_has_labels.val = true;
                    } else {
                      const _bind$3 = _M0FP211dsju_2dsudo10moonpromql17parse__float__str(val, 0);
                      let _tmp$5;
                      if (_bind$3.$tag === 1) {
                        const _ok = _bind$3;
                        _tmp$5 = _ok._0;
                      } else {
                        return _bind$3;
                      }
                      cur_sample_val.val = _tmp$5;
                      cur_sample_has_val.val = true;
                    }
                  }
                }
              } else {
                if (section === "alert_rule_test") {
                  if (_key === "exp_alerts") {
                    if (val === "[]") {
                      _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN28flush__expected__alert__itemS2849(_env$5);
                      cur_exp_alerts.val = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql17YamlExpectedAlertE([], 0);
                    }
                    break _L;
                  }
                  if (_key === "eval_time" || _key === "alertname") {
                    if (is_item) {
                      _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN18flush__alert__testS2850(_env$6);
                    }
                    if (_key === "eval_time") {
                      const _bind$3 = _M0FP211dsju_2dsudo10moonpromql20parse__duration__str(val);
                      let _tmp$5;
                      if (_bind$3.$tag === 1) {
                        const _ok = _bind$3;
                        _tmp$5 = _ok._0;
                      } else {
                        return _bind$3;
                      }
                      cur_at_time.val = _tmp$5;
                    } else {
                      cur_at_name.val = val;
                    }
                  } else {
                    if (_key === "exp_labels") {
                      if (is_item) {
                        _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN28flush__expected__alert__itemS2849(_env$5);
                        cur_ea_open.val = true;
                      } else {
                        if (!cur_ea_open.val) {
                          cur_ea_open.val = true;
                        }
                      }
                      if (val === "") {
                        sub_map = "exp_labels";
                        sub_map_indent = is_item ? _indent + 2 | 0 : _indent;
                      } else {
                        const pairs = _M0FP211dsju_2dsudo10moonpromql25parse__inline__label__map(val);
                        let _tmp$5 = 0;
                        while (true) {
                          const k = _tmp$5;
                          if (k < pairs.len) {
                            const _tmp$6 = cur_ea_labels.val;
                            if (k < 0 || k >= pairs.len) {
                              $panic();
                            }
                            _M0MPC15array5Array4pushGlE(_tmp$6, pairs.buf[k]);
                            _tmp$5 = k + 1 | 0;
                            continue;
                          } else {
                            break;
                          }
                        }
                      }
                    } else {
                      if (_key === "exp_annotations") {
                        if (is_item) {
                          _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN28flush__expected__alert__itemS2849(_env$5);
                          cur_ea_open.val = true;
                        } else {
                          if (!cur_ea_open.val) {
                            cur_ea_open.val = true;
                          }
                        }
                        if (val === "") {
                          sub_map = "exp_annotations";
                          sub_map_indent = is_item ? _indent + 2 | 0 : _indent;
                        } else {
                          const pairs = _M0FP211dsju_2dsudo10moonpromql25parse__inline__label__map(val);
                          let _tmp$5 = 0;
                          while (true) {
                            const k = _tmp$5;
                            if (k < pairs.len) {
                              const _tmp$6 = cur_ea_annotations.val;
                              if (k < 0 || k >= pairs.len) {
                                $panic();
                              }
                              _M0MPC15array5Array4pushGlE(_tmp$6, pairs.buf[k]);
                              _tmp$5 = k + 1 | 0;
                              continue;
                            } else {
                              break;
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
        break _L;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yamlN18flush__test__groupS2852(_env$8);
  let first_series_interval;
  if (test_groups.len > 0) {
    if (0 >= test_groups.len) {
      $panic();
    }
    first_series_interval = test_groups.buf[0].series_interval_ms;
  } else {
    first_series_interval = eval_interval_ms.val;
  }
  const all_series = new _M0TPB5ArrayGsE([], 0);
  const all_expr_tests = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12ExprTestCaseE([], 0);
  const all_alert_tests = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql20YamlAlertExpectationE([], 0);
  let _tmp$3 = 0;
  while (true) {
    const g = _tmp$3;
    if (g < test_groups.len) {
      if (g < 0 || g >= test_groups.len) {
        $panic();
      }
      const tg = test_groups.buf[g];
      let _tmp$4 = 0;
      while (true) {
        const k = _tmp$4;
        if (k < tg.input_series.len) {
          const _bind = tg.input_series;
          if (k < 0 || k >= _bind.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGlE(all_series, _bind.buf[k]);
          _tmp$4 = k + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$5 = 0;
      while (true) {
        const k = _tmp$5;
        if (k < tg.expr_tests.len) {
          const _bind = tg.expr_tests;
          if (k < 0 || k >= _bind.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGlE(all_expr_tests, _bind.buf[k]);
          _tmp$5 = k + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$6 = 0;
      while (true) {
        const k = _tmp$6;
        if (k < tg.alert_tests.len) {
          const _bind = tg.alert_tests;
          if (k < 0 || k >= _bind.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGlE(all_alert_tests, _bind.buf[k]);
          _tmp$6 = k + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$3 = g + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql13YamlRuleSuiteRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(new _M0TP211dsju_2dsudo10moonpromql13YamlRuleSuite(eval_interval_ms.val, first_series_interval, recording_rules, alert_rules, all_series, all_expr_tests, all_alert_tests, test_groups));
}
function _M0MP211dsju_2dsudo10moonpromql6Labels3get(self, name) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.pairs.len) {
      const _bind = self.pairs;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      if (_bind.buf[i].name === name) {
        const _bind$2 = self.pairs;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        return _bind$2.buf[i].value;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return "";
}
function _M0FP211dsju_2dsudo10moonpromql37alert__instance__matches__expectation(inst, exp) {
  let _tmp = 0;
  while (true) {
    const k = _tmp;
    if (k < exp.exp_labels.len) {
      const _bind = exp.exp_labels;
      if (k < 0 || k >= _bind.len) {
        $panic();
      }
      const _bind$2 = _bind.buf[k];
      const _lk = _bind$2._0;
      const _lv = _bind$2._1;
      const _p = _M0MP211dsju_2dsudo10moonpromql6Labels3get(inst.labels, _lk);
      if (!(_p === _lv)) {
        return false;
      }
      _tmp = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2 = 0;
  while (true) {
    const k = _tmp$2;
    if (k < exp.exp_annotations.len) {
      const _bind = exp.exp_annotations;
      if (k < 0 || k >= _bind.len) {
        $panic();
      }
      const _bind$2 = _bind.buf[k];
      const _ak = _bind$2._0;
      const _av = _bind$2._1;
      const _p = _M0MP211dsju_2dsudo10moonpromql6Labels3get(inst.annotations, _ak);
      if (!(_p === _av)) {
        return false;
      }
      _tmp$2 = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP211dsju_2dsudo10moonpromql14ceil__to__step(ts, step) {
  if (step === 0n) {
    $panic();
  }
  const rem = BigInt.asUintN(64, BigInt.asIntN(64, ts) % BigInt.asIntN(64, step));
  return BigInt.asUintN(64, rem) === BigInt.asUintN(64, 0n) ? ts : BigInt.asIntN(64, rem) > BigInt.asIntN(64, 0n) ? BigInt.asUintN(64, ts + BigInt.asUintN(64, step - rem)) : BigInt.asUintN(64, ts - rem);
}
function _M0FP211dsju_2dsudo10moonpromql11cmp__passes(op, a, b) {
  switch (op) {
    case 6: {
      return a === b;
    }
    case 7: {
      return a !== b;
    }
    case 8: {
      return a < b;
    }
    case 9: {
      return a <= b;
    }
    case 10: {
      return a > b;
    }
    case 11: {
      return a >= b;
    }
    default: {
      return true;
    }
  }
}
function _M0FP211dsju_2dsudo10moonpromql17compute__quantile(q, values) {
  if (values.len === 0) {
    return 0 / 0;
  }
  if (q < 0) {
    return -1 / 0;
  }
  if (q > 1) {
    return 1 / 0;
  }
  const sorted = _M0MPC15array5Array4copyGdE(values);
  _M0MPC15array5Array8sort__byGdE(sorted, (a, b) => $compare_float(a, b));
  const n = sorted.len;
  if (n === 1) {
    if (0 >= sorted.len) {
      $panic();
    }
    return sorted.buf[0];
  }
  const rank = q * ((n - 1 | 0) + 0);
  const lower = _M0MPC16double6Double7to__int(_M0MPC16double6Double5floor(rank));
  const upper = _M0MPC16double6Double7to__int(_M0MPC16double6Double4ceil(rank));
  const weight = rank - (lower + 0);
  if (lower < 0 || lower >= sorted.len) {
    $panic();
  }
  const _tmp = sorted.buf[lower] * (1 - weight);
  if (upper < 0 || upper >= sorted.len) {
    $panic();
  }
  return _tmp + sorted.buf[upper] * weight;
}
function _M0MP211dsju_2dsudo10moonpromql6Labels5empty() {
  return new _M0TP211dsju_2dsudo10moonpromql6Labels(new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql9LabelPairE([], 0));
}
function _M0MP211dsju_2dsudo10moonpromql6Labels11from__pairs(raw) {
  const pairs = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql9LabelPairE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < raw.len) {
      if (i < 0 || i >= raw.len) {
        $panic();
      }
      const _bind = raw.buf[i];
      const _k = _bind._0;
      const _v = _bind._1;
      const _p = "";
      if (!(_v === _p)) {
        let found = false;
        let _tmp$2 = 0;
        while (true) {
          const j = _tmp$2;
          if (j < pairs.len) {
            if (j < 0 || j >= pairs.len) {
              $panic();
            }
            if (pairs.buf[j].name === _k) {
              const _bind$2 = new _M0TP211dsju_2dsudo10moonpromql9LabelPair(_k, _v);
              if (j < 0 || j >= pairs.len) {
                $panic();
              }
              pairs.buf[j] = _bind$2;
              found = true;
              break;
            }
            _tmp$2 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (!found) {
          _M0MPC15array5Array4pushGlE(pairs, new _M0TP211dsju_2dsudo10moonpromql9LabelPair(_k, _v));
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array8sort__byGlE(pairs, (a, b) => _M0IPC16string6StringPB7Compare7compare(a.name, b.name));
  return new _M0TP211dsju_2dsudo10moonpromql6Labels(pairs);
}
function _M0MP211dsju_2dsudo10moonpromql6Labels10keep__only(self, names) {
  const raw = new _M0TPB5ArrayGUssEE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.pairs.len) {
      const _bind = self.pairs;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const p = _bind.buf[i];
      if (_M0MPC15array5Array8containsGsE(names, p.name)) {
        _M0MPC15array5Array4pushGlE(raw, { _0: p.name, _1: p.value });
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MP211dsju_2dsudo10moonpromql6Labels11from__pairs(raw);
}
function _M0MP211dsju_2dsudo10moonpromql6Labels14without__names(self, names) {
  const raw = new _M0TPB5ArrayGUssEE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.pairs.len) {
      const _bind = self.pairs;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const p = _bind.buf[i];
      if (!_M0MPC15array5Array8containsGsE(names, p.name)) {
        _M0MPC15array5Array4pushGlE(raw, { _0: p.name, _1: p.value });
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MP211dsju_2dsudo10moonpromql6Labels11from__pairs(raw);
}
function _M0FP211dsju_2dsudo10moonpromql13group__labels(labels, grouping) {
  switch (grouping.$tag) {
    case 0: {
      return _M0MP211dsju_2dsudo10moonpromql6Labels5empty();
    }
    case 1: {
      const _By = grouping;
      const _names = _By._0;
      return _M0MP211dsju_2dsudo10moonpromql6Labels10keep__only(labels, _names);
    }
    default: {
      const _Without = grouping;
      const _names$2 = _Without._0;
      const drop_list = _M0MPC15array5Array4copyGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(_names$2);
      _M0MPC15array5Array4pushGlE(drop_list, "__name__");
      return _M0MP211dsju_2dsudo10moonpromql6Labels14without__names(labels, drop_list);
    }
  }
}
function _M0MP211dsju_2dsudo10moonpromql6Labels3set(self, name, value) {
  const raw = new _M0TPB5ArrayGUssEE([], 0);
  let replaced = false;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.pairs.len) {
      const _bind = self.pairs;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const p = _bind.buf[i];
      if (p.name === name) {
        const _p = "";
        if (!(value === _p)) {
          _M0MPC15array5Array4pushGlE(raw, { _0: name, _1: value });
        }
        replaced = true;
      } else {
        _M0MPC15array5Array4pushGlE(raw, { _0: p.name, _1: p.value });
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2;
  if (!replaced) {
    const _p = "";
    _tmp$2 = !(value === _p);
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    _M0MPC15array5Array4pushGlE(raw, { _0: name, _1: value });
  }
  return _M0MP211dsju_2dsudo10moonpromql6Labels11from__pairs(raw);
}
function _M0MP211dsju_2dsudo10moonpromql6Labels9signature(self) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.pairs.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 31);
      }
      const _bind = self.pairs;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _p = _bind.buf[i].name;
      buf.val = `${buf.val}${_p}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 61);
      const _bind$2 = self.pairs;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const _p$2 = _bind$2.buf[i].value;
      buf.val = `${buf.val}${_p$2}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP211dsju_2dsudo10moonpromql17eval__aggregation(op, samples, param, grouping, ts_ms) {
  if (samples.len === 0) {
    return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleERP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0));
  }
  const group_keys = new _M0TPB5ArrayGsE([], 0);
  const group_lbls = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql6LabelsE([], 0);
  const group_items = new _M0TPB5ArrayGRPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleEE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < samples.len) {
      if (i < 0 || i >= samples.len) {
        $panic();
      }
      const s = samples.buf[i];
      const gl = _M0FP211dsju_2dsudo10moonpromql13group__labels(s.labels, grouping);
      const sig = _M0MP211dsju_2dsudo10moonpromql6Labels9signature(gl);
      let idx = -1;
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j < group_keys.len) {
          if (j < 0 || j >= group_keys.len) {
            $panic();
          }
          if (group_keys.buf[j] === sig) {
            idx = j;
            break;
          }
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (idx === -1) {
        _M0MPC15array5Array4pushGlE(group_keys, sig);
        _M0MPC15array5Array4pushGlE(group_lbls, gl);
        _M0MPC15array5Array4pushGlE(group_items, new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([s], 1));
      } else {
        const _bind = idx;
        if (_bind < 0 || _bind >= group_items.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGlE(group_items.buf[_bind], s);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
  let _tmp$2 = 0;
  while (true) {
    const g = _tmp$2;
    if (g < group_keys.len) {
      _L: {
        if (g < 0 || g >= group_lbls.len) {
          $panic();
        }
        const gl = group_lbls.buf[g];
        if (g < 0 || g >= group_items.len) {
          $panic();
        }
        const items = group_items.buf[g];
        const vals = new _M0TPB5ArrayGdE([], 0);
        let _tmp$3 = 0;
        while (true) {
          const i = _tmp$3;
          if (i < items.len) {
            if (i < 0 || i >= items.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGdE(vals, items.buf[i].value);
            _tmp$3 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _L$2: {
          _L$3: {
            _L$4: {
              _L$5: {
                switch (op) {
                  case 0: {
                    let acc = 0;
                    let _tmp$4 = 0;
                    while (true) {
                      const i = _tmp$4;
                      if (i < vals.len) {
                        const _tmp$5 = acc;
                        if (i < 0 || i >= vals.len) {
                          $panic();
                        }
                        acc = _tmp$5 + vals.buf[i];
                        _tmp$4 = i + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(gl, ts_ms, acc));
                    break;
                  }
                  case 3: {
                    let acc$2 = 0;
                    let _tmp$5 = 0;
                    while (true) {
                      const i = _tmp$5;
                      if (i < vals.len) {
                        const _tmp$6 = acc$2;
                        if (i < 0 || i >= vals.len) {
                          $panic();
                        }
                        acc$2 = _tmp$6 + vals.buf[i];
                        _tmp$5 = i + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(gl, ts_ms, acc$2 / (vals.len + 0)));
                    break;
                  }
                  case 4: {
                    _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(gl, ts_ms, vals.len + 0));
                    break;
                  }
                  case 11: {
                    _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(gl, ts_ms, 1));
                    break;
                  }
                  case 1: {
                    if (0 >= vals.len) {
                      $panic();
                    }
                    let best = vals.buf[0];
                    let _tmp$6 = 1;
                    while (true) {
                      const i = _tmp$6;
                      if (i < vals.len) {
                        let _tmp$7;
                        const _p = best;
                        if (_p !== _p) {
                          _tmp$7 = true;
                        } else {
                          let _tmp$8;
                          if (i < 0 || i >= vals.len) {
                            $panic();
                          }
                          const _p$2 = vals.buf[i];
                          if (!(_p$2 !== _p$2)) {
                            if (i < 0 || i >= vals.len) {
                              $panic();
                            }
                            _tmp$8 = vals.buf[i] < best;
                          } else {
                            _tmp$8 = false;
                          }
                          _tmp$7 = _tmp$8;
                        }
                        if (_tmp$7) {
                          if (i < 0 || i >= vals.len) {
                            $panic();
                          }
                          best = vals.buf[i];
                        }
                        _tmp$6 = i + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(gl, ts_ms, best));
                    break;
                  }
                  case 2: {
                    if (0 >= vals.len) {
                      $panic();
                    }
                    let best$2 = vals.buf[0];
                    let _tmp$7 = 1;
                    while (true) {
                      const i = _tmp$7;
                      if (i < vals.len) {
                        let _tmp$8;
                        const _p = best$2;
                        if (_p !== _p) {
                          _tmp$8 = true;
                        } else {
                          let _tmp$9;
                          if (i < 0 || i >= vals.len) {
                            $panic();
                          }
                          const _p$2 = vals.buf[i];
                          if (!(_p$2 !== _p$2)) {
                            if (i < 0 || i >= vals.len) {
                              $panic();
                            }
                            _tmp$9 = vals.buf[i] > best$2;
                          } else {
                            _tmp$9 = false;
                          }
                          _tmp$8 = _tmp$9;
                        }
                        if (_tmp$8) {
                          if (i < 0 || i >= vals.len) {
                            $panic();
                          }
                          best$2 = vals.buf[i];
                        }
                        _tmp$7 = i + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(gl, ts_ms, best$2));
                    break;
                  }
                  case 6: {
                    break _L$5;
                  }
                  case 5: {
                    break _L$5;
                  }
                  case 9: {
                    let q;
                    _L$6: {
                      _L$7: {
                        if (param === undefined) {
                          break _L$7;
                        } else {
                          const _Some = param;
                          const _x = _Some;
                          if (_x.$tag === 0) {
                            const _Scalar = _x;
                            q = _Scalar._0;
                          } else {
                            break _L$7;
                          }
                        }
                        break _L$6;
                      }
                      return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleERP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("quantile() requires scalar parameter"));
                    }
                    _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(gl, ts_ms, _M0FP211dsju_2dsudo10moonpromql17compute__quantile(q, vals)));
                    break;
                  }
                  case 7: {
                    break _L$3;
                  }
                  case 8: {
                    break _L$3;
                  }
                  default: {
                    let lbl_name;
                    _L$7: {
                      _L$8: {
                        if (param === undefined) {
                          break _L$8;
                        } else {
                          const _Some = param;
                          const _x = _Some;
                          if (_x.$tag === 1) {
                            const _StrVal = _x;
                            lbl_name = _StrVal._0;
                          } else {
                            break _L$8;
                          }
                        }
                        break _L$7;
                      }
                      return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleERP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("count_values requires string label parameter"));
                    }
                    const seen = new _M0TPB5ArrayGUsiEE([], 0);
                    let _tmp$8 = 0;
                    while (true) {
                      const i = _tmp$8;
                      if (i < vals.len) {
                        if (i < 0 || i >= vals.len) {
                          $panic();
                        }
                        const vs = String(vals.buf[i]);
                        let found = false;
                        let _tmp$9 = 0;
                        while (true) {
                          const j = _tmp$9;
                          if (j < seen.len) {
                            if (j < 0 || j >= seen.len) {
                              $panic();
                            }
                            if (seen.buf[j]._0 === vs) {
                              if (j < 0 || j >= seen.len) {
                                $panic();
                              }
                              const _bind = { _0: vs, _1: seen.buf[j]._1 + 1 | 0 };
                              if (j < 0 || j >= seen.len) {
                                $panic();
                              }
                              seen.buf[j] = _bind;
                              found = true;
                              break;
                            }
                            _tmp$9 = j + 1 | 0;
                            continue;
                          } else {
                            break;
                          }
                        }
                        if (!found) {
                          _M0MPC15array5Array4pushGlE(seen, { _0: vs, _1: 1 });
                        }
                        _tmp$8 = i + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    let _tmp$9 = 0;
                    while (true) {
                      const i = _tmp$9;
                      if (i < seen.len) {
                        if (i < 0 || i >= seen.len) {
                          $panic();
                        }
                        const _tmp$10 = _M0MP211dsju_2dsudo10moonpromql6Labels3set(gl, lbl_name, seen.buf[i]._0);
                        if (i < 0 || i >= seen.len) {
                          $panic();
                        }
                        _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_tmp$10, ts_ms, seen.buf[i]._1 + 0));
                        _tmp$9 = i + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                  }
                }
                break _L$4;
              }
              let mean = 0;
              let _tmp$4 = 0;
              while (true) {
                const i = _tmp$4;
                if (i < vals.len) {
                  const _tmp$5 = mean;
                  if (i < 0 || i >= vals.len) {
                    $panic();
                  }
                  mean = _tmp$5 + vals.buf[i];
                  _tmp$4 = i + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              mean = mean / (vals.len + 0);
              let var_acc = 0;
              let _tmp$5 = 0;
              while (true) {
                const i = _tmp$5;
                if (i < vals.len) {
                  if (i < 0 || i >= vals.len) {
                    $panic();
                  }
                  const d = vals.buf[i] - mean;
                  var_acc = var_acc + d * d;
                  _tmp$5 = i + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              const variance = var_acc / (vals.len + 0);
              const res = _M0IP211dsju_2dsudo10moonpromql5AggOpPB2Eq5equal(op, 5) ? Math.sqrt(variance) : variance;
              _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(gl, ts_ms, res));
            }
            break _L$2;
          }
          let k;
          _L$4: {
            _L$5: {
              if (param === undefined) {
                break _L$5;
              } else {
                const _Some = param;
                const _x = _Some;
                if (_x.$tag === 0) {
                  const _Scalar = _x;
                  const _v = _Scalar._0;
                  k = _M0MPC16double6Double7to__int(_v);
                } else {
                  break _L$5;
                }
              }
              break _L$4;
            }
            return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleERP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("topk/bottomk requires scalar k parameter"));
          }
          if (k <= 0) {
            break _L;
          }
          const sorted = _M0MPC15array5Array4copyGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(items);
          if (_M0IP211dsju_2dsudo10moonpromql5AggOpPB2Eq5equal(op, 7)) {
            _M0MPC15array5Array8sort__byGlE(sorted, (a, b) => $compare_float(b.value, a.value));
          } else {
            _M0MPC15array5Array8sort__byGlE(sorted, (a, b) => $compare_float(a.value, b.value));
          }
          const limit = k < sorted.len ? k : sorted.len;
          let _tmp$4 = 0;
          while (true) {
            const i = _tmp$4;
            if (i < limit) {
              if (i < 0 || i >= sorted.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGlE(out, sorted.buf[i]);
              _tmp$4 = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
        break _L;
      }
      _tmp$2 = g + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleERP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(out);
}
function _M0FP211dsju_2dsudo10moonpromql25absent__labels__from__arg(arg) {
  let _tmp = arg;
  _L: while (true) {
    const arg$2 = _tmp;
    let inner;
    _L$2: {
      let matchers;
      _L$3: {
        switch (arg$2.$tag) {
          case 2: {
            const _VectorSelector = arg$2;
            const _matchers = _VectorSelector._1;
            matchers = _matchers;
            break _L$3;
          }
          case 3: {
            const _MatrixSelector = arg$2;
            const _matchers$2 = _MatrixSelector._1;
            matchers = _matchers$2;
            break _L$3;
          }
          case 4: {
            const _SubqueryExpr = arg$2;
            const _inner = _SubqueryExpr._0;
            inner = _inner;
            break _L$2;
          }
          case 9: {
            const _ParenExpr = arg$2;
            const _inner$2 = _ParenExpr._0;
            inner = _inner$2;
            break _L$2;
          }
          default: {
            return _M0MP211dsju_2dsudo10moonpromql6Labels5empty();
          }
        }
      }
      const pairs = new _M0TPB5ArrayGUssEE([], 0);
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < matchers.len) {
          let _tmp$3;
          if (i < 0 || i >= matchers.len) {
            $panic();
          }
          if (_M0IP211dsju_2dsudo10moonpromql7MatchOpPB2Eq5equal(matchers.buf[i].op, 0)) {
            if (i < 0 || i >= matchers.len) {
              $panic();
            }
            const _p = matchers.buf[i].name;
            const _p$2 = "__name__";
            _tmp$3 = !(_p === _p$2);
          } else {
            _tmp$3 = false;
          }
          if (_tmp$3) {
            if (i < 0 || i >= matchers.len) {
              $panic();
            }
            const _tmp$4 = matchers.buf[i].name;
            if (i < 0 || i >= matchers.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGlE(pairs, { _0: _tmp$4, _1: matchers.buf[i].value });
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0MP211dsju_2dsudo10moonpromql6Labels11from__pairs(pairs);
    }
    _tmp = inner;
    continue;
  }
}
function _M0FP211dsju_2dsudo10moonpromql25eval__histogram__quantile(q, samples, ts_ms) {
  const keys = new _M0TPB5ArrayGsE([], 0);
  const group_lbls = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql6LabelsE([], 0);
  const buckets = new _M0TPB5ArrayGRPB5ArrayGUddEEE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < samples.len) {
      _L: {
        if (i < 0 || i >= samples.len) {
          $panic();
        }
        const s = samples.buf[i];
        const le_str = _M0MP211dsju_2dsudo10moonpromql6Labels3get(s.labels, "le");
        if (le_str === "") {
          break _L;
        }
        let upper;
        let _try_err;
        _L$2: {
          _L$3: {
            const _bind = _M0FP211dsju_2dsudo10moonpromql17parse__float__str(le_str, 0);
            if (_bind.$tag === 1) {
              const _ok = _bind;
              upper = _ok._0;
            } else {
              const _err = _bind;
              _try_err = _err._0;
              break _L$3;
            }
            break _L$2;
          }
          break _L;
        }
        const gl = _M0MP211dsju_2dsudo10moonpromql6Labels14without__names(s.labels, new _M0TPB5ArrayGsE(["le", "__name__"], 2));
        const sig = _M0MP211dsju_2dsudo10moonpromql6Labels9signature(gl);
        let idx = -1;
        let _tmp$2 = 0;
        while (true) {
          const j = _tmp$2;
          if (j < keys.len) {
            if (j < 0 || j >= keys.len) {
              $panic();
            }
            if (keys.buf[j] === sig) {
              idx = j;
              break;
            }
            _tmp$2 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (idx === -1) {
          _M0MPC15array5Array4pushGlE(keys, sig);
          _M0MPC15array5Array4pushGlE(group_lbls, gl);
          _M0MPC15array5Array4pushGlE(buckets, new _M0TPB5ArrayGUddEE([{ _0: upper, _1: s.value }], 1));
        } else {
          const _bind = idx;
          if (_bind < 0 || _bind >= buckets.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGlE(buckets.buf[_bind], { _0: upper, _1: s.value });
        }
        break _L;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
  let _tmp$2 = 0;
  while (true) {
    const g = _tmp$2;
    if (g < keys.len) {
      _L: {
        if (g < 0 || g >= buckets.len) {
          $panic();
        }
        const b = buckets.buf[g];
        _M0MPC15array5Array8sort__byGlE(b, (a, c) => $compare_float(a._0, c._0));
        if (b.len < 2) {
          if (g < 0 || g >= group_lbls.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(group_lbls.buf[g], ts_ms, 0 / 0));
          break _L;
        }
        if (q < 0) {
          if (g < 0 || g >= group_lbls.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(group_lbls.buf[g], ts_ms, -1 / 0));
          break _L;
        }
        if (q > 1) {
          if (g < 0 || g >= group_lbls.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(group_lbls.buf[g], ts_ms, 1 / 0));
          break _L;
        }
        let _tmp$3 = 1;
        while (true) {
          const i = _tmp$3;
          if (i < b.len) {
            if (i < 0 || i >= b.len) {
              $panic();
            }
            const _tmp$4 = b.buf[i]._1;
            const _bind = i - 1 | 0;
            if (_bind < 0 || _bind >= b.len) {
              $panic();
            }
            if (_tmp$4 < b.buf[_bind]._1) {
              if (i < 0 || i >= b.len) {
                $panic();
              }
              const _tmp$5 = b.buf[i]._0;
              const _bind$2 = i - 1 | 0;
              if (_bind$2 < 0 || _bind$2 >= b.len) {
                $panic();
              }
              const _bind$3 = { _0: _tmp$5, _1: b.buf[_bind$2]._1 };
              if (i < 0 || i >= b.len) {
                $panic();
              }
              b.buf[i] = _bind$3;
            }
            _tmp$3 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind = b.len - 1 | 0;
        if (_bind < 0 || _bind >= b.len) {
          $panic();
        }
        const total = b.buf[_bind]._1;
        if (total === 0) {
          if (g < 0 || g >= group_lbls.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(group_lbls.buf[g], ts_ms, 0 / 0));
          break _L;
        }
        const rank = q * total;
        let idx = 0;
        while (true) {
          let _tmp$4;
          if (idx < (b.len - 1 | 0)) {
            const _bind$2 = idx;
            if (_bind$2 < 0 || _bind$2 >= b.len) {
              $panic();
            }
            _tmp$4 = b.buf[_bind$2]._1 < rank;
          } else {
            _tmp$4 = false;
          }
          if (_tmp$4) {
            idx = idx + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        let res;
        if (idx === (b.len - 1 | 0)) {
          const _bind$2 = b.len - 2 | 0;
          if (_bind$2 < 0 || _bind$2 >= b.len) {
            $panic();
          }
          res = b.buf[_bind$2]._0;
        } else {
          let _tmp$4;
          if (idx === 0) {
            if (0 >= b.len) {
              $panic();
            }
            _tmp$4 = b.buf[0]._0 <= 0;
          } else {
            _tmp$4 = false;
          }
          if (_tmp$4) {
            if (0 >= b.len) {
              $panic();
            }
            res = b.buf[0]._0;
          } else {
            let b_start;
            if (idx === 0) {
              b_start = 0;
            } else {
              const _bind$2 = idx - 1 | 0;
              if (_bind$2 < 0 || _bind$2 >= b.len) {
                $panic();
              }
              b_start = b.buf[_bind$2]._0;
            }
            let c_start;
            if (idx === 0) {
              c_start = 0;
            } else {
              const _bind$2 = idx - 1 | 0;
              if (_bind$2 < 0 || _bind$2 >= b.len) {
                $panic();
              }
              c_start = b.buf[_bind$2]._1;
            }
            const _bind$2 = idx;
            if (_bind$2 < 0 || _bind$2 >= b.len) {
              $panic();
            }
            const b_end = b.buf[_bind$2]._0;
            const _bind$3 = idx;
            if (_bind$3 < 0 || _bind$3 >= b.len) {
              $panic();
            }
            const c_end = b.buf[_bind$3]._1;
            res = c_end === c_start ? b_end : b_start + (b_end - b_start) * ((rank - c_start) / (c_end - c_start));
          }
        }
        if (g < 0 || g >= group_lbls.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(group_lbls.buf[g], ts_ms, res));
        break _L;
      }
      _tmp$2 = g + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP211dsju_2dsudo10moonpromql18extrapolated__rate(samples, range_start_ms, range_end_ms, is_counter, is_rate) {
  const range_ms = BigInt.asUintN(64, range_end_ms - range_start_ms);
  if (samples.len < 2 || BigInt.asIntN(64, range_ms) <= BigInt.asIntN(64, 0n)) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  if (0 >= samples.len) {
    $panic();
  }
  const first = samples.buf[0];
  const _bind = samples.len - 1 | 0;
  if (_bind < 0 || _bind >= samples.len) {
    $panic();
  }
  const last = samples.buf[_bind];
  let result_val = last.value - first.value;
  if (is_counter) {
    let correction = 0;
    let _tmp = 1;
    while (true) {
      const i = _tmp;
      if (i < samples.len) {
        if (i < 0 || i >= samples.len) {
          $panic();
        }
        const _tmp$2 = samples.buf[i].value;
        const _bind$2 = i - 1 | 0;
        if (_bind$2 < 0 || _bind$2 >= samples.len) {
          $panic();
        }
        if (_tmp$2 < samples.buf[_bind$2].value) {
          const _tmp$3 = correction;
          const _bind$3 = i - 1 | 0;
          if (_bind$3 < 0 || _bind$3 >= samples.len) {
            $panic();
          }
          correction = _tmp$3 + samples.buf[_bind$3].value;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    result_val = result_val + correction;
  }
  const sampled_interval = $f64_convert_i64(BigInt.asIntN(64, BigInt.asUintN(64, last.ts_ms - first.ts_ms))) / 1000;
  if (sampled_interval <= 0) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  const avg_interval = sampled_interval / ((samples.len - 1 | 0) + 0);
  let duration_to_start = $f64_convert_i64(BigInt.asIntN(64, BigInt.asUintN(64, first.ts_ms - range_start_ms))) / 1000;
  let duration_to_end = $f64_convert_i64(BigInt.asIntN(64, BigInt.asUintN(64, range_end_ms - last.ts_ms))) / 1000;
  if (duration_to_start < 0) {
    duration_to_start = 0;
  }
  if (duration_to_end < 0) {
    duration_to_end = 0;
  }
  const extrapolate_threshold = avg_interval * 1.1;
  let ext_to_start = duration_to_start;
  if (duration_to_start >= extrapolate_threshold) {
    ext_to_start = avg_interval / 2;
  }
  if (is_counter && (result_val > 0 && first.value >= 0)) {
    const zero_cutoff = sampled_interval * (first.value / result_val);
    if (ext_to_start > zero_cutoff) {
      ext_to_start = zero_cutoff;
    }
  }
  let ext_to_end = duration_to_end;
  if (duration_to_end >= extrapolate_threshold) {
    ext_to_end = avg_interval / 2;
  }
  const factor = (sampled_interval + ext_to_start + ext_to_end) / sampled_interval;
  const extrapolated = result_val * factor;
  return is_rate ? new _M0DTPC16option6OptionGdE4Some(extrapolated / ($f64_convert_i64(BigInt.asIntN(64, range_ms)) / 1000)) : new _M0DTPC16option6OptionGdE4Some(extrapolated);
}
function _M0FP211dsju_2dsudo10moonpromql13join__strings(items, sep) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < items.len) {
      if (i > 0) {
        buf.val = `${buf.val}${sep}`;
      }
      if (i < 0 || i >= items.len) {
        $panic();
      }
      const _p = items.buf[i];
      buf.val = `${buf.val}${_p}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP211dsju_2dsudo10moonpromql15resolve__at__ts(at_ms, eval_ts_ms, query_start_ms, query_end_ms) {
  const eff_start = BigInt.asUintN(64, query_start_ms) === BigInt.asUintN(64, _M0FP211dsju_2dsudo10moonpromql22unset__bound__sentinel) ? eval_ts_ms : query_start_ms;
  const eff_end = BigInt.asUintN(64, query_end_ms) === BigInt.asUintN(64, _M0FP211dsju_2dsudo10moonpromql22unset__bound__sentinel) ? eval_ts_ms : query_end_ms;
  if (at_ms === undefined) {
    return eval_ts_ms;
  } else {
    const _Some = at_ms;
    const _t = _Some;
    return BigInt.asUintN(64, _t) === BigInt.asUintN(64, _M0FP211dsju_2dsudo10moonpromql19at__start__sentinel) ? eff_start : BigInt.asUintN(64, _t) === BigInt.asUintN(64, _M0FP211dsju_2dsudo10moonpromql17at__end__sentinel) ? eff_end : _t;
  }
}
function _M0FP211dsju_2dsudo10moonpromql24range__bounds__for__expr(arg, eval_ts_ms, query_start_ms, query_end_ms) {
  let _tmp = arg;
  _L: while (true) {
    const arg$2 = _tmp;
    switch (arg$2.$tag) {
      case 3: {
        const _MatrixSelector = arg$2;
        const _range_ms = _MatrixSelector._2;
        const _offset_ms = _MatrixSelector._3;
        const _at_ms = _MatrixSelector._4;
        const base_ts = _M0FP211dsju_2dsudo10moonpromql15resolve__at__ts(_at_ms, eval_ts_ms, query_start_ms, query_end_ms);
        const end_ts = BigInt.asUintN(64, base_ts - _offset_ms);
        return { _0: BigInt.asUintN(64, end_ts - _range_ms), _1: end_ts };
      }
      case 4: {
        const _SubqueryExpr = arg$2;
        const _range_ms$2 = _SubqueryExpr._1;
        const _offset_ms$2 = _SubqueryExpr._3;
        const _at_ms$2 = _SubqueryExpr._4;
        const base_ts$2 = _M0FP211dsju_2dsudo10moonpromql15resolve__at__ts(_at_ms$2, eval_ts_ms, query_start_ms, query_end_ms);
        const end_ts$2 = BigInt.asUintN(64, base_ts$2 - _offset_ms$2);
        return { _0: BigInt.asUintN(64, end_ts$2 - _range_ms$2), _1: end_ts$2 };
      }
      case 9: {
        const _ParenExpr = arg$2;
        const _inner = _ParenExpr._0;
        _tmp = _inner;
        continue _L;
      }
      default: {
        return { _0: eval_ts_ms, _1: eval_ts_ms };
      }
    }
  }
}
function _M0FP211dsju_2dsudo10moonpromql18match__char__class(ch, negated, items) {
  let matched = false;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < items.len) {
      if (i < 0 || i >= items.len) {
        $panic();
      }
      const _bind = items.buf[i];
      let ok;
      switch (_bind.$tag) {
        case 0: {
          const _Single = _bind;
          const _c = _Single._0;
          ok = ch === _c;
          break;
        }
        case 1: {
          const _Range = _bind;
          const _a = _Range._0;
          const _b = _Range._1;
          ok = ch >= _a && ch <= _b;
          break;
        }
        case 2: {
          ok = ch >= 48 && ch <= 57;
          break;
        }
        case 3: {
          ok = ch >= 97 && ch <= 122 || (ch >= 65 && ch <= 90 || (ch >= 48 && ch <= 57 || ch === 95));
          break;
        }
        default: {
          ok = ch === 32 || (ch === 9 || (ch === 10 || ch === 13));
        }
      }
      if (ok) {
        matched = true;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return negated ? !matched : matched;
}
function _M0FP211dsju_2dsudo10moonpromql11match__node(node, text, pos, groups, cont) {
  switch (node.$tag) {
    case 0: {
      return cont(pos);
    }
    case 1: {
      return pos < text.len && cont(pos + 1 | 0);
    }
    case 2: {
      const _Literal = node;
      const _c = _Literal._0;
      if (pos < text.len) {
        let _tmp;
        if (pos < 0 || pos >= text.len) {
          $panic();
        }
        if (text.buf[pos] === _c) {
          _tmp = cont(pos + 1 | 0);
        } else {
          _tmp = false;
        }
        return _tmp;
      } else {
        return false;
      }
    }
    case 3: {
      const _CharClass = node;
      const _neg = _CharClass._0;
      const _items = _CharClass._1;
      if (pos < text.len) {
        let _tmp;
        if (pos < 0 || pos >= text.len) {
          $panic();
        }
        if (_M0FP211dsju_2dsudo10moonpromql18match__char__class(text.buf[pos], _neg, _items)) {
          _tmp = cont(pos + 1 | 0);
        } else {
          _tmp = false;
        }
        return _tmp;
      } else {
        return false;
      }
    }
    case 7: {
      const _Group = node;
      const _gid = _Group._0;
      const _inner = _Group._1;
      let saved;
      if (_gid >= 0 && _gid < groups.len) {
        if (_gid < 0 || _gid >= groups.len) {
          $panic();
        }
        saved = groups.buf[_gid];
      } else {
        saved = undefined;
      }
      const ok = _M0FP211dsju_2dsudo10moonpromql11match__node(_inner, text, pos, groups, (end_pos) => {
        if (_gid >= 0 && _gid < groups.len) {
          const _bind = { _0: pos, _1: end_pos };
          if (_gid < 0 || _gid >= groups.len) {
            $panic();
          }
          groups.buf[_gid] = _bind;
        }
        return cont(end_pos);
      });
      if (!ok && (_gid >= 0 && _gid < groups.len)) {
        if (_gid < 0 || _gid >= groups.len) {
          $panic();
        }
        groups.buf[_gid] = saved;
      }
      return ok;
    }
    case 4: {
      const _Seq = node;
      const _nodes = _Seq._0;
      return _M0FP211dsju_2dsudo10moonpromql10match__seq(_nodes, 0, text, pos, groups, cont);
    }
    case 5: {
      const _Alt = node;
      const _branches = _Alt._0;
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < _branches.len) {
          if (i < 0 || i >= _branches.len) {
            $panic();
          }
          if (_M0FP211dsju_2dsudo10moonpromql11match__node(_branches.buf[i], text, pos, groups, cont)) {
            return true;
          }
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return false;
    }
    default: {
      const _Repeat = node;
      const _inner$2 = _Repeat._0;
      const _min_rep = _Repeat._1;
      const _max_rep = _Repeat._2;
      return _M0FP211dsju_2dsudo10moonpromql13match__repeat(_inner$2, _min_rep, _max_rep, 0, text, pos, groups, cont);
    }
  }
}
function _M0FP211dsju_2dsudo10moonpromql13match__repeat(inner, min_rep, max_rep, count, text, pos, groups, cont) {
  let can_more;
  if (max_rep === undefined) {
    can_more = true;
  } else {
    const _Some = max_rep;
    const _m = _Some;
    can_more = count < _m;
  }
  if (can_more) {
    const greedy = _M0FP211dsju_2dsudo10moonpromql11match__node(inner, text, pos, groups, (next_pos) => {
      if (next_pos === pos && count >= min_rep) {
        return false;
      }
      return _M0FP211dsju_2dsudo10moonpromql13match__repeat(inner, min_rep, max_rep, count + 1 | 0, text, next_pos, groups, cont);
    });
    if (greedy) {
      return true;
    }
  }
  if (count >= min_rep) {
    return cont(pos);
  }
  return false;
}
function _M0FP211dsju_2dsudo10moonpromql10match__seq(nodes, idx, text, pos, groups, cont) {
  if (idx >= nodes.len) {
    return cont(pos);
  }
  if (idx < 0 || idx >= nodes.len) {
    $panic();
  }
  return _M0FP211dsju_2dsudo10moonpromql11match__node(nodes.buf[idx], text, pos, groups, (next_pos) => _M0FP211dsju_2dsudo10moonpromql10match__seq(nodes, idx + 1 | 0, text, next_pos, groups, cont));
}
function _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self) {
  if (self.pos < self.chars.len) {
    const _bind = self.chars;
    const _bind$2 = self.pos;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    const c = _bind.buf[_bind$2];
    self.pos = self.pos + 1 | 0;
    return c;
  } else {
    return -1;
  }
}
function _M0MP211dsju_2dsudo10moonpromql8ReParser4peek(self) {
  if (self.pos < self.chars.len) {
    const _bind = self.chars;
    const _bind$2 = self.pos;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    return _bind.buf[_bind$2];
  } else {
    return -1;
  }
}
function _M0MP211dsju_2dsudo10moonpromql8ReParser12parse__class(self) {
  _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
  let negated;
  if (_M0IPC16option6OptionPB2Eq5equalGcE(_M0MP211dsju_2dsudo10moonpromql8ReParser4peek(self), _M0MP211dsju_2dsudo10moonpromql8ReParser12parse__classN6constrS3377)) {
    _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
    negated = true;
  } else {
    negated = false;
  }
  const items = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql13CharClassItemE([], 0);
  _L: while (true) {
    _L$2: {
      _L$3: {
        const _bind = _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
        if (_bind === -1) {
          break _L$3;
        } else {
          const _Some = _bind;
          const _x = _Some;
          switch (_x) {
            case 93: {
              break _L$3;
            }
            case 92: {
              const _bind$2 = _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
              if (_bind$2 === -1) {
                break _L;
              } else {
                const _Some$2 = _bind$2;
                const _x$2 = _Some$2;
                switch (_x$2) {
                  case 100: {
                    _M0MPC15array5Array4pushGlE(items, _M0DTP211dsju_2dsudo10moonpromql13CharClassItem5Digit__);
                    break;
                  }
                  case 119: {
                    _M0MPC15array5Array4pushGlE(items, _M0DTP211dsju_2dsudo10moonpromql13CharClassItem4Word__);
                    break;
                  }
                  case 115: {
                    _M0MPC15array5Array4pushGlE(items, _M0DTP211dsju_2dsudo10moonpromql13CharClassItem5Space__);
                    break;
                  }
                  default: {
                    _M0MPC15array5Array4pushGlE(items, new _M0DTP211dsju_2dsudo10moonpromql13CharClassItem6Single(_x$2));
                  }
                }
              }
              break;
            }
            default: {
              if (_M0IPC16option6OptionPB2Eq5equalGcE(_M0MP211dsju_2dsudo10moonpromql8ReParser4peek(self), _M0MP211dsju_2dsudo10moonpromql8ReParser12parse__classN6constrS3378)) {
                const saved = self.pos;
                _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
                _L$4: {
                  _L$5: {
                    const _bind$3 = _M0MP211dsju_2dsudo10moonpromql8ReParser4peek(self);
                    if (_bind$3 === -1) {
                      break _L$5;
                    } else {
                      const _Some$2 = _bind$3;
                      const _x$2 = _Some$2;
                      if (_x$2 === 93) {
                        break _L$5;
                      } else {
                        _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
                        _M0MPC15array5Array4pushGlE(items, new _M0DTP211dsju_2dsudo10moonpromql13CharClassItem5Range(_x, _x$2));
                      }
                    }
                    break _L$4;
                  }
                  self.pos = saved;
                  _M0MPC15array5Array4pushGlE(items, new _M0DTP211dsju_2dsudo10moonpromql13CharClassItem6Single(_x));
                }
              } else {
                _M0MPC15array5Array4pushGlE(items, new _M0DTP211dsju_2dsudo10moonpromql13CharClassItem6Single(_x));
              }
            }
          }
        }
        break _L$2;
      }
      break;
    }
    continue;
  }
  return new _M0DTP211dsju_2dsudo10moonpromql6ReNode9CharClass(negated, items);
}
function _M0MP211dsju_2dsudo10moonpromql8ReParser11parse__uint(self) {
  let v = 0;
  let has = false;
  while (true) {
    _L: {
      _L$2: {
        const _bind = _M0MP211dsju_2dsudo10moonpromql8ReParser4peek(self);
        if (_bind === -1) {
          break _L$2;
        } else {
          const _Some = _bind;
          const _c = _Some;
          if (_c >= 48 && _c <= 57) {
            v = (Math.imul(v, 10) | 0) + (_c - 48 | 0) | 0;
            _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
            has = true;
          } else {
            break _L$2;
          }
        }
        break _L;
      }
      break;
    }
    continue;
  }
  return has ? v : undefined;
}
function _M0MP211dsju_2dsudo10moonpromql8ReParser25parse__braced__quantifier(self) {
  const _bind = _M0MP211dsju_2dsudo10moonpromql8ReParser11parse__uint(self);
  let lo;
  if (_bind === undefined) {
    return undefined;
  } else {
    const _Some = _bind;
    lo = _Some;
  }
  _L: {
    const _bind$2 = _M0MP211dsju_2dsudo10moonpromql8ReParser4peek(self);
    if (_bind$2 === -1) {
      break _L;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      switch (_x) {
        case 125: {
          _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
          return { _0: lo, _1: lo };
        }
        case 44: {
          _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
          if (_M0IPC16option6OptionPB2Eq5equalGcE(_M0MP211dsju_2dsudo10moonpromql8ReParser4peek(self), _M0MP211dsju_2dsudo10moonpromql8ReParser25parse__braced__quantifierN6constrS3403)) {
            _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
            return { _0: lo, _1: undefined };
          } else {
            _L$2: {
              const _bind$3 = _M0MP211dsju_2dsudo10moonpromql8ReParser11parse__uint(self);
              if (_bind$3 === undefined) {
                break _L$2;
              } else {
                const _Some$2 = _bind$3;
                const _hi = _Some$2;
                if (_M0IPC16option6OptionPB2Eq5equalGcE(_M0MP211dsju_2dsudo10moonpromql8ReParser4peek(self), _M0MP211dsju_2dsudo10moonpromql8ReParser25parse__braced__quantifierN6constrS3404)) {
                  _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
                  return { _0: lo, _1: _hi };
                } else {
                  break _L$2;
                }
              }
            }
            return undefined;
          }
        }
        default: {
          break _L;
        }
      }
    }
  }
  return undefined;
}
function _M0MP211dsju_2dsudo10moonpromql8ReParser10parse__alt(self) {
  const branches = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql6ReNodeE([_M0MP211dsju_2dsudo10moonpromql8ReParser10parse__seq(self)], 1);
  while (true) {
    if (_M0IPC16option6OptionPB2Eq5equalGcE(_M0MP211dsju_2dsudo10moonpromql8ReParser4peek(self), _M0MP211dsju_2dsudo10moonpromql8ReParser10parse__altN6constrS3417)) {
      _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
      _M0MPC15array5Array4pushGlE(branches, _M0MP211dsju_2dsudo10moonpromql8ReParser10parse__seq(self));
      continue;
    } else {
      break;
    }
  }
  if (branches.len === 1) {
    if (0 >= branches.len) {
      $panic();
    }
    return branches.buf[0];
  } else {
    return new _M0DTP211dsju_2dsudo10moonpromql6ReNode3Alt(branches);
  }
}
function _M0MP211dsju_2dsudo10moonpromql8ReParser10parse__seq(self) {
  const nodes = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql6ReNodeE([], 0);
  while (true) {
    _L: {
      _L$2: {
        const _bind = _M0MP211dsju_2dsudo10moonpromql8ReParser4peek(self);
        if (_bind === -1) {
          break _L$2;
        } else {
          const _Some = _bind;
          const _x = _Some;
          switch (_x) {
            case 124: {
              break _L$2;
            }
            case 41: {
              break _L$2;
            }
            default: {
              _M0MPC15array5Array4pushGlE(nodes, _M0MP211dsju_2dsudo10moonpromql8ReParser17parse__quantified(self));
            }
          }
        }
        break _L;
      }
      break;
    }
    continue;
  }
  if (nodes.len === 0) {
    return _M0DTP211dsju_2dsudo10moonpromql6ReNode5Empty__;
  } else {
    if (nodes.len === 1) {
      if (0 >= nodes.len) {
        $panic();
      }
      return nodes.buf[0];
    } else {
      return new _M0DTP211dsju_2dsudo10moonpromql6ReNode3Seq(nodes);
    }
  }
}
function _M0MP211dsju_2dsudo10moonpromql8ReParser17parse__quantified(self) {
  const atom = _M0MP211dsju_2dsudo10moonpromql8ReParser11parse__atom(self);
  _L: {
    const _bind = _M0MP211dsju_2dsudo10moonpromql8ReParser4peek(self);
    if (_bind === -1) {
      break _L;
    } else {
      const _Some = _bind;
      const _x = _Some;
      switch (_x) {
        case 42: {
          _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
          if (_M0IPC16option6OptionPB2Eq5equalGcE(_M0MP211dsju_2dsudo10moonpromql8ReParser4peek(self), _M0MP211dsju_2dsudo10moonpromql8ReParser17parse__quantifiedN6constrS3428)) {
            _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
          }
          return new _M0DTP211dsju_2dsudo10moonpromql6ReNode6Repeat(atom, 0, undefined);
        }
        case 43: {
          _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
          if (_M0IPC16option6OptionPB2Eq5equalGcE(_M0MP211dsju_2dsudo10moonpromql8ReParser4peek(self), _M0MP211dsju_2dsudo10moonpromql8ReParser17parse__quantifiedN6constrS3429)) {
            _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
          }
          return new _M0DTP211dsju_2dsudo10moonpromql6ReNode6Repeat(atom, 1, undefined);
        }
        case 63: {
          _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
          return new _M0DTP211dsju_2dsudo10moonpromql6ReNode6Repeat(atom, 0, _M0MP211dsju_2dsudo10moonpromql8ReParser17parse__quantifiedN6constrS3430);
        }
        case 123: {
          const saved = self.pos;
          _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
          const _bind$2 = _M0MP211dsju_2dsudo10moonpromql8ReParser25parse__braced__quantifier(self);
          if (_bind$2 === undefined) {
            self.pos = saved;
            return atom;
          } else {
            const _Some$2 = _bind$2;
            const _x$2 = _Some$2;
            const _lo = _x$2._0;
            const _hi = _x$2._1;
            return new _M0DTP211dsju_2dsudo10moonpromql6ReNode6Repeat(atom, _lo, _hi);
          }
        }
        default: {
          break _L;
        }
      }
    }
  }
  return atom;
}
function _M0MP211dsju_2dsudo10moonpromql8ReParser11parse__atom(self) {
  _L: {
    const _bind = _M0MP211dsju_2dsudo10moonpromql8ReParser4peek(self);
    if (_bind === -1) {
      return _M0DTP211dsju_2dsudo10moonpromql6ReNode5Empty__;
    } else {
      const _Some = _bind;
      const _x = _Some;
      switch (_x) {
        case 40: {
          _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
          let non_cap;
          let _tmp;
          if ((self.pos + 1 | 0) < self.chars.len) {
            let _tmp$2;
            const _bind$2 = self.chars;
            const _bind$3 = self.pos;
            if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
              $panic();
            }
            if (_bind$2.buf[_bind$3] === 63) {
              const _bind$4 = self.chars;
              const _bind$5 = self.pos + 1 | 0;
              if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
                $panic();
              }
              _tmp$2 = _bind$4.buf[_bind$5] === 58;
            } else {
              _tmp$2 = false;
            }
            _tmp = _tmp$2;
          } else {
            _tmp = false;
          }
          if (_tmp) {
            self.pos = self.pos + 2 | 0;
            non_cap = true;
          } else {
            non_cap = false;
          }
          let gid;
          if (non_cap) {
            gid = -1;
          } else {
            self.group_count = self.group_count + 1 | 0;
            gid = self.group_count;
          }
          const inner = _M0MP211dsju_2dsudo10moonpromql8ReParser10parse__alt(self);
          if (_M0IPC16option6OptionPB2Eq5equalGcE(_M0MP211dsju_2dsudo10moonpromql8ReParser4peek(self), _M0MP211dsju_2dsudo10moonpromql8ReParser11parse__atomN6constrS3443)) {
            _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
          }
          return non_cap ? inner : new _M0DTP211dsju_2dsudo10moonpromql6ReNode5Group(gid, inner);
        }
        case 91: {
          return _M0MP211dsju_2dsudo10moonpromql8ReParser12parse__class(self);
        }
        case 46: {
          _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
          return _M0DTP211dsju_2dsudo10moonpromql6ReNode7AnyChar__;
        }
        case 94: {
          break _L;
        }
        case 36: {
          break _L;
        }
        case 92: {
          _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
          const _bind$2 = _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
          if (_bind$2 === -1) {
            return _M0DTP211dsju_2dsudo10moonpromql6ReNode5Empty__;
          } else {
            const _Some$2 = _bind$2;
            const _x$2 = _Some$2;
            switch (_x$2) {
              case 100: {
                return new _M0DTP211dsju_2dsudo10moonpromql6ReNode9CharClass(false, new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql13CharClassItemE([_M0DTP211dsju_2dsudo10moonpromql13CharClassItem5Digit__], 1));
              }
              case 68: {
                return new _M0DTP211dsju_2dsudo10moonpromql6ReNode9CharClass(true, new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql13CharClassItemE([_M0DTP211dsju_2dsudo10moonpromql13CharClassItem5Digit__], 1));
              }
              case 119: {
                return new _M0DTP211dsju_2dsudo10moonpromql6ReNode9CharClass(false, new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql13CharClassItemE([_M0DTP211dsju_2dsudo10moonpromql13CharClassItem4Word__], 1));
              }
              case 87: {
                return new _M0DTP211dsju_2dsudo10moonpromql6ReNode9CharClass(true, new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql13CharClassItemE([_M0DTP211dsju_2dsudo10moonpromql13CharClassItem4Word__], 1));
              }
              case 115: {
                return new _M0DTP211dsju_2dsudo10moonpromql6ReNode9CharClass(false, new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql13CharClassItemE([_M0DTP211dsju_2dsudo10moonpromql13CharClassItem5Space__], 1));
              }
              case 83: {
                return new _M0DTP211dsju_2dsudo10moonpromql6ReNode9CharClass(true, new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql13CharClassItemE([_M0DTP211dsju_2dsudo10moonpromql13CharClassItem5Space__], 1));
              }
              default: {
                return new _M0DTP211dsju_2dsudo10moonpromql6ReNode7Literal(_x$2);
              }
            }
          }
        }
        default: {
          _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
          return new _M0DTP211dsju_2dsudo10moonpromql6ReNode7Literal(_x);
        }
      }
    }
  }
  _M0MP211dsju_2dsudo10moonpromql8ReParser4next(self);
  return _M0DTP211dsju_2dsudo10moonpromql6ReNode5Empty__;
}
function _M0FP211dsju_2dsudo10moonpromql20regex__replace__full(pattern, text, replacement) {
  const parser = new _M0TP211dsju_2dsudo10moonpromql8ReParser(_M0MPC16string6String9to__array(pattern), 0, 0);
  const ast = _M0MP211dsju_2dsudo10moonpromql8ReParser10parse__alt(parser);
  const chars = _M0MPC16string6String9to__array(text);
  const groups = _M0MPC15array5Array4makeGOUiiEE(parser.group_count + 1 | 0, undefined);
  const ok = _M0FP211dsju_2dsudo10moonpromql11match__node(ast, chars, 0, groups, (end_pos) => end_pos === chars.len);
  if (!ok) {
    return undefined;
  }
  const rep = _M0MPC16string6String9to__array(replacement);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = 0;
  while (true) {
    if (i < rep.len) {
      let _tmp;
      const _bind = i;
      if (_bind < 0 || _bind >= rep.len) {
        $panic();
      }
      if (rep.buf[_bind] === 36) {
        let _tmp$2;
        if ((i + 1 | 0) < rep.len) {
          const _bind$2 = i + 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= rep.len) {
            $panic();
          }
          const _p = rep.buf[_bind$2];
          _tmp$2 = _p >= 48 && _p <= 57;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        let gid = 0;
        i = i + 1 | 0;
        while (true) {
          let _tmp$2;
          if (i < rep.len) {
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= rep.len) {
              $panic();
            }
            const _p = rep.buf[_bind$2];
            _tmp$2 = _p >= 48 && _p <= 57;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            const _tmp$3 = Math.imul(gid, 10) | 0;
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= rep.len) {
              $panic();
            }
            gid = _tmp$3 + (rep.buf[_bind$2] - 48 | 0) | 0;
            i = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (gid === 0) {
          buf.val = `${buf.val}${text}`;
        } else {
          if (gid < groups.len) {
            const _bind$2 = gid;
            if (_bind$2 < 0 || _bind$2 >= groups.len) {
              $panic();
            }
            const _bind$3 = groups.buf[_bind$2];
            if (_bind$3 === undefined) {
            } else {
              const _Some = _bind$3;
              const _x = _Some;
              const _s = _x._0;
              const _e = _x._1;
              const _bind$4 = chars.len;
              const _bind$5 = _s < 0 ? 0 : _s > _bind$4 ? _bind$4 : _s;
              const _bind$6 = _e < 0 ? 0 : _e > _bind$4 ? _bind$4 : _e;
              const _p = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$5, _bind$6 > _bind$5 ? _bind$6 : _bind$5));
              buf.val = `${buf.val}${_p}`;
            }
          }
        }
      } else {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= rep.len) {
          $panic();
        }
        _M0IPB13StringBuilderPB6Logger11write__char(buf, rep.buf[_bind$2]);
        i = i + 1 | 0;
      }
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP211dsju_2dsudo10moonpromql13unix__to__utc(sec_f) {
  const sec = $i64_trunc_f64(_M0MPC16double6Double5floor(sec_f));
  if (86400n === 0n) {
    $panic();
  }
  let days = BigInt.asUintN(64, BigInt.asIntN(64, sec) / BigInt.asIntN(64, 86400n));
  if (86400n === 0n) {
    $panic();
  }
  let rem = BigInt.asUintN(64, BigInt.asIntN(64, sec) % BigInt.asIntN(64, 86400n));
  if (BigInt.asIntN(64, rem) < BigInt.asIntN(64, 0n)) {
    rem = BigInt.asUintN(64, rem + 86400n);
    days = BigInt.asUintN(64, days - 1n);
  }
  if (3600n === 0n) {
    $panic();
  }
  const hour = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asIntN(64, rem) / BigInt.asIntN(64, 3600n)))) | 0;
  if (3600n === 0n) {
    $panic();
  }
  if (60n === 0n) {
    $panic();
  }
  const minute = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asIntN(64, rem) % BigInt.asIntN(64, 3600n))) / BigInt.asIntN(64, 60n)))) | 0;
  if (7n === 0n) {
    $panic();
  }
  let dow = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asIntN(64, BigInt.asUintN(64, days + 4n)) % BigInt.asIntN(64, 7n)))) | 0;
  if (dow < 0) {
    dow = dow + 7 | 0;
  }
  const z = BigInt.asUintN(64, days + 719468n);
  if (146097n === 0n) {
    $panic();
  }
  const era = BigInt.asUintN(64, BigInt.asIntN(64, BigInt.asIntN(64, z) >= BigInt.asIntN(64, 0n) ? z : BigInt.asUintN(64, z - 146096n)) / BigInt.asIntN(64, 146097n));
  const doe = BigInt.asUintN(64, z - BigInt.asUintN(64, era * 146097n));
  if (1460n === 0n) {
    $panic();
  }
  const _tmp = BigInt.asUintN(64, doe - BigInt.asUintN(64, BigInt.asIntN(64, doe) / BigInt.asIntN(64, 1460n)));
  if (36524n === 0n) {
    $panic();
  }
  const _tmp$2 = BigInt.asUintN(64, _tmp + BigInt.asUintN(64, BigInt.asIntN(64, doe) / BigInt.asIntN(64, 36524n)));
  if (146096n === 0n) {
    $panic();
  }
  if (365n === 0n) {
    $panic();
  }
  const yoe = BigInt.asUintN(64, BigInt.asIntN(64, BigInt.asUintN(64, _tmp$2 - BigInt.asUintN(64, BigInt.asIntN(64, doe) / BigInt.asIntN(64, 146096n)))) / BigInt.asIntN(64, 365n));
  let y = Number(BigInt.asIntN(32, BigInt.asUintN(64, yoe + BigInt.asUintN(64, era * 400n)))) | 0;
  const _tmp$3 = BigInt.asUintN(64, 365n * yoe);
  if (4n === 0n) {
    $panic();
  }
  const _tmp$4 = BigInt.asUintN(64, _tmp$3 + BigInt.asUintN(64, BigInt.asIntN(64, yoe) / BigInt.asIntN(64, 4n)));
  if (100n === 0n) {
    $panic();
  }
  const doy = Number(BigInt.asIntN(32, BigInt.asUintN(64, doe - BigInt.asUintN(64, _tmp$4 - BigInt.asUintN(64, BigInt.asIntN(64, yoe) / BigInt.asIntN(64, 100n)))))) | 0;
  const mp = ((Math.imul(5, doy) | 0) + 2 | 0) / 153 | 0;
  const d = (doy - (((Math.imul(153, mp) | 0) + 2 | 0) / 5 | 0) | 0) + 1 | 0;
  const m = mp < 10 ? mp + 3 | 0 : mp - 9 | 0;
  if (m <= 2) {
    y = y + 1 | 0;
  }
  const is_leap = (y % 4 | 0) === 0 && (y % 100 | 0) !== 0 || (y % 400 | 0) === 0;
  let dim;
  switch (m) {
    case 1: {
      dim = 31;
      break;
    }
    case 3: {
      dim = 31;
      break;
    }
    case 5: {
      dim = 31;
      break;
    }
    case 7: {
      dim = 31;
      break;
    }
    case 8: {
      dim = 31;
      break;
    }
    case 10: {
      dim = 31;
      break;
    }
    case 12: {
      dim = 31;
      break;
    }
    case 4: {
      dim = 30;
      break;
    }
    case 6: {
      dim = 30;
      break;
    }
    case 9: {
      dim = 30;
      break;
    }
    case 11: {
      dim = 30;
      break;
    }
    case 2: {
      dim = is_leap ? 29 : 28;
      break;
    }
    default: {
      dim = 30;
    }
  }
  return { _0: y, _1: m, _2: d, _3: dow, _4: hour, _5: minute, _6: dim };
}
function _M0MP211dsju_2dsudo10moonpromql6Labels4drop(self, name) {
  return _M0MP211dsju_2dsudo10moonpromql6Labels3set(self, name, "");
}
function _M0FP211dsju_2dsudo10moonpromql19eval__scalar__binop(op, a, b) {
  switch (op) {
    case 0: {
      return a + b;
    }
    case 1: {
      return a - b;
    }
    case 2: {
      return a * b;
    }
    case 3: {
      return a / b;
    }
    case 4: {
      return b === 0 ? 0 / 0 : a - _M0MPC16double6Double5trunc(a / b) * b;
    }
    case 5: {
      return _M0FPC14math3pow(a, b);
    }
    case 6: {
      return a === b ? 1 : 0;
    }
    case 7: {
      return a !== b ? 1 : 0;
    }
    case 8: {
      return a < b ? 1 : 0;
    }
    case 9: {
      return a <= b ? 1 : 0;
    }
    case 10: {
      return a > b ? 1 : 0;
    }
    case 11: {
      return a >= b ? 1 : 0;
    }
    default: {
      return 0 / 0;
    }
  }
}
function _M0FP211dsju_2dsudo10moonpromql16match__signature(labels, m) {
  if (m.on) {
    return _M0MP211dsju_2dsudo10moonpromql6Labels9signature(_M0MP211dsju_2dsudo10moonpromql6Labels10keep__only(labels, m.matching_labels));
  } else {
    const dropped = _M0MPC15array5Array4copyGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(m.matching_labels);
    _M0MPC15array5Array4pushGlE(dropped, "__name__");
    return _M0MP211dsju_2dsudo10moonpromql6Labels9signature(_M0MP211dsju_2dsudo10moonpromql6Labels14without__names(labels, dropped));
  }
}
function _M0MP211dsju_2dsudo10moonpromql5BinOp14is__comparison(self) {
  switch (self) {
    case 6: {
      return true;
    }
    case 7: {
      return true;
    }
    case 8: {
      return true;
    }
    case 9: {
      return true;
    }
    case 10: {
      return true;
    }
    case 11: {
      return true;
    }
    default: {
      return false;
    }
  }
}
function _M0FP211dsju_2dsudo10moonpromql26result__labels__for__binop(op, lhs, rhs, m) {
  const _bind = m.card;
  let base;
  if (_bind === 2) {
    base = rhs;
  } else {
    base = lhs;
  }
  if (!_M0MP211dsju_2dsudo10moonpromql5BinOp14is__comparison(op) || m.return_bool) {
    base = _M0MP211dsju_2dsudo10moonpromql6Labels4drop(base, "__name__");
  }
  if (_M0IP211dsju_2dsudo10moonpromql4CardPB2Eq5equal(m.card, 1)) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < m.include_labels.len) {
        const _bind$2 = m.include_labels;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        const lbl = _bind$2.buf[i];
        const v = _M0MP211dsju_2dsudo10moonpromql6Labels3get(rhs, lbl);
        const _p = "";
        if (!(v === _p)) {
          base = _M0MP211dsju_2dsudo10moonpromql6Labels3set(base, lbl, v);
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    if (_M0IP211dsju_2dsudo10moonpromql4CardPB2Eq5equal(m.card, 2)) {
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < m.include_labels.len) {
          const _bind$2 = m.include_labels;
          if (i < 0 || i >= _bind$2.len) {
            $panic();
          }
          const lbl = _bind$2.buf[i];
          const v = _M0MP211dsju_2dsudo10moonpromql6Labels3get(lhs, lbl);
          const _p = "";
          if (!(v === _p)) {
            base = _M0MP211dsju_2dsudo10moonpromql6Labels3set(base, lbl, v);
          }
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
  }
  return base;
}
function _M0FP211dsju_2dsudo10moonpromql19eval__vector__binop(op, lhs, rhs, m, ts_ms) {
  if (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(op, 12)) {
    const rhs_sigs = new _M0TPB5ArrayGsE([], 0);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < rhs.len) {
        if (i < 0 || i >= rhs.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGlE(rhs_sigs, _M0FP211dsju_2dsudo10moonpromql16match__signature(rhs.buf[i].labels, m));
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < lhs.len) {
        if (i < 0 || i >= lhs.len) {
          $panic();
        }
        if (_M0MPC15array5Array8containsGsE(rhs_sigs, _M0FP211dsju_2dsudo10moonpromql16match__signature(lhs.buf[i].labels, m))) {
          if (i < 0 || i >= lhs.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGlE(out, lhs.buf[i]);
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleERP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(out);
  }
  if (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(op, 14)) {
    const rhs_sigs = new _M0TPB5ArrayGsE([], 0);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < rhs.len) {
        if (i < 0 || i >= rhs.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGlE(rhs_sigs, _M0FP211dsju_2dsudo10moonpromql16match__signature(rhs.buf[i].labels, m));
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < lhs.len) {
        if (i < 0 || i >= lhs.len) {
          $panic();
        }
        if (!_M0MPC15array5Array8containsGsE(rhs_sigs, _M0FP211dsju_2dsudo10moonpromql16match__signature(lhs.buf[i].labels, m))) {
          if (i < 0 || i >= lhs.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGlE(out, lhs.buf[i]);
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleERP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(out);
  }
  if (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(op, 13)) {
    const lhs_sigs = new _M0TPB5ArrayGsE([], 0);
    const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < lhs.len) {
        if (i < 0 || i >= lhs.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGlE(lhs_sigs, _M0FP211dsju_2dsudo10moonpromql16match__signature(lhs.buf[i].labels, m));
        if (i < 0 || i >= lhs.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGlE(out, lhs.buf[i]);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < rhs.len) {
        if (i < 0 || i >= rhs.len) {
          $panic();
        }
        if (!_M0MPC15array5Array8containsGsE(lhs_sigs, _M0FP211dsju_2dsudo10moonpromql16match__signature(rhs.buf[i].labels, m))) {
          if (i < 0 || i >= rhs.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGlE(out, rhs.buf[i]);
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleERP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(out);
  }
  const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < lhs.len) {
      _L: {
        if (i < 0 || i >= lhs.len) {
          $panic();
        }
        const l = lhs.buf[i];
        const lsig = _M0FP211dsju_2dsudo10moonpromql16match__signature(l.labels, m);
        const matches = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
        let _tmp$2 = 0;
        while (true) {
          const j = _tmp$2;
          if (j < rhs.len) {
            if (j < 0 || j >= rhs.len) {
              $panic();
            }
            if (_M0FP211dsju_2dsudo10moonpromql16match__signature(rhs.buf[j].labels, m) === lsig) {
              if (j < 0 || j >= rhs.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGlE(matches, rhs.buf[j]);
            }
            _tmp$2 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (matches.len === 0) {
          break _L;
        }
        if (_M0IP211dsju_2dsudo10moonpromql4CardPB2Eq5equal(m.card, 0) && matches.len > 1) {
          return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleERP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("found duplicate series for the match group on the right-hand-side"));
        }
        let _tmp$3 = 0;
        while (true) {
          const k = _tmp$3;
          if (k < matches.len) {
            if (k < 0 || k >= matches.len) {
              $panic();
            }
            const r = matches.buf[k];
            if (_M0MP211dsju_2dsudo10moonpromql5BinOp14is__comparison(op)) {
              const passed = _M0FP211dsju_2dsudo10moonpromql11cmp__passes(op, l.value, r.value);
              if (m.return_bool) {
                _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_M0FP211dsju_2dsudo10moonpromql26result__labels__for__binop(op, l.labels, r.labels, m), ts_ms, passed ? 1 : 0));
              } else {
                if (passed) {
                  _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_M0FP211dsju_2dsudo10moonpromql26result__labels__for__binop(op, l.labels, r.labels, m), ts_ms, l.value));
                }
              }
            } else {
              const val = _M0FP211dsju_2dsudo10moonpromql19eval__scalar__binop(op, l.value, r.value);
              _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_M0FP211dsju_2dsudo10moonpromql26result__labels__for__binop(op, l.labels, r.labels, m), ts_ms, val));
            }
            _tmp$3 = k + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break _L;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleERP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(out);
}
function _M0FP211dsju_2dsudo10moonpromql18regex__full__match(pattern, text) {
  const parser = new _M0TP211dsju_2dsudo10moonpromql8ReParser(_M0MPC16string6String9to__array(pattern), 0, 0);
  const ast = _M0MP211dsju_2dsudo10moonpromql8ReParser10parse__alt(parser);
  const chars = _M0MPC16string6String9to__array(text);
  const groups = _M0MPC15array5Array4makeGOUiiEE(parser.group_count + 1 | 0, undefined);
  return _M0FP211dsju_2dsudo10moonpromql11match__node(ast, chars, 0, groups, (end_pos) => end_pos === chars.len);
}
function _M0MP211dsju_2dsudo10moonpromql6Labels7matches(self, metric, matchers) {
  let _tmp;
  const _p = "";
  if (!(metric === _p)) {
    const _p$2 = _M0MP211dsju_2dsudo10moonpromql6Labels3get(self, "__name__");
    _tmp = !(_p$2 === metric);
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return false;
  }
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < matchers.len) {
      if (i < 0 || i >= matchers.len) {
        $panic();
      }
      const m = matchers.buf[i];
      const actual = _M0MP211dsju_2dsudo10moonpromql6Labels3get(self, m.name);
      const _bind = m.op;
      let ok;
      switch (_bind) {
        case 0: {
          ok = actual === m.value;
          break;
        }
        case 1: {
          const _p$2 = m.value;
          ok = !(actual === _p$2);
          break;
        }
        case 2: {
          ok = _M0FP211dsju_2dsudo10moonpromql18regex__full__match(m.value, actual);
          break;
        }
        default: {
          ok = !_M0FP211dsju_2dsudo10moonpromql18regex__full__match(m.value, actual);
        }
      }
      if (!ok) {
        return false;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MP211dsju_2dsudo10moonpromql4Tsdb6select(self, metric, matchers) {
  const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql6SeriesE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.series.len) {
      const _bind = self.series;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      if (_M0MP211dsju_2dsudo10moonpromql6Labels7matches(_bind.buf[i].labels, metric, matchers)) {
        const _bind$2 = self.series;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGlE(out, _bind$2.buf[i]);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP211dsju_2dsudo10moonpromql21eval__instant_2einner(tsdb, expr, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode) {
  return _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, expr, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, eval_ts_ms, eval_ts_ms);
}
function _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, expr, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms) {
  let _tmp = expr;
  _L: while (true) {
    const expr$2 = _tmp;
    switch (expr$2.$tag) {
      case 0: {
        const _NumberLiteral = expr$2;
        const _v = _NumberLiteral._0;
        return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Scalar(_v));
      }
      case 1: {
        const _StringLiteral = expr$2;
        const _s = _StringLiteral._0;
        return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6StrVal(_s));
      }
      case 9: {
        const _ParenExpr = expr$2;
        const _inner = _ParenExpr._0;
        _tmp = _inner;
        continue _L;
      }
      case 5: {
        const _UnaryExpr = expr$2;
        const _op = _UnaryExpr._0;
        const _inner$2 = _UnaryExpr._1;
        const _bind = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, _inner$2, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
        let v;
        if (_bind.$tag === 1) {
          const _ok = _bind;
          v = _ok._0;
        } else {
          return _bind;
        }
        if (_op === 0) {
          return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(v);
        } else {
          switch (v.$tag) {
            case 0: {
              const _Scalar = v;
              const _x = _Scalar._0;
              return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Scalar(-_x));
            }
            case 2: {
              const _Vector = v;
              const _samples = _Vector._0;
              const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
              let _tmp$2 = 0;
              while (true) {
                const i = _tmp$2;
                if (i < _samples.len) {
                  if (i < 0 || i >= _samples.len) {
                    $panic();
                  }
                  const _tmp$3 = _M0MP211dsju_2dsudo10moonpromql6Labels4drop(_samples.buf[i].labels, "__name__");
                  if (i < 0 || i >= _samples.len) {
                    $panic();
                  }
                  _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_tmp$3, eval_ts_ms, -_samples.buf[i].value));
                  _tmp$2 = i + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(out));
            }
            default: {
              return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("unary negation only applies to scalar or vector"));
            }
          }
        }
      }
      case 2: {
        const _VectorSelector = expr$2;
        const _metric = _VectorSelector._0;
        const _matchers = _VectorSelector._1;
        const _offset_ms = _VectorSelector._2;
        const _at_ms = _VectorSelector._3;
        const base_ts = _M0FP211dsju_2dsudo10moonpromql15resolve__at__ts(_at_ms, eval_ts_ms, q_start_ms, q_end_ms);
        const ref_ts = BigInt.asUintN(64, base_ts - _offset_ms);
        const min_ts = BigInt.asUintN(64, ref_ts - lookback_ms);
        const matched = _M0MP211dsju_2dsudo10moonpromql4Tsdb6select(tsdb, _metric, _matchers);
        const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
        let _tmp$2 = 0;
        while (true) {
          const i = _tmp$2;
          if (i < matched.len) {
            if (i < 0 || i >= matched.len) {
              $panic();
            }
            const s = matched.buf[i];
            let best = undefined;
            let _tmp$3 = 0;
            while (true) {
              const j = _tmp$3;
              if (j < s.samples.len) {
                const _bind$2 = s.samples;
                if (j < 0 || j >= _bind$2.len) {
                  $panic();
                }
                const pt = _bind$2.buf[j];
                let in_win;
                if (range_mode === 0) {
                  in_win = BigInt.asIntN(64, pt.ts_ms) > BigInt.asIntN(64, min_ts) && BigInt.asIntN(64, pt.ts_ms) <= BigInt.asIntN(64, ref_ts);
                } else {
                  in_win = BigInt.asIntN(64, pt.ts_ms) >= BigInt.asIntN(64, min_ts) && BigInt.asIntN(64, pt.ts_ms) <= BigInt.asIntN(64, ref_ts);
                }
                if (in_win) {
                  best = pt;
                }
                _tmp$3 = j + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            let latest_stale = undefined;
            let _tmp$4 = 0;
            while (true) {
              const j = _tmp$4;
              if (j < s.stale_ts.len) {
                const _bind$2 = s.stale_ts;
                if (j < 0 || j >= _bind$2.len) {
                  $panic();
                }
                const st = _bind$2.buf[j];
                let in_win;
                if (range_mode === 0) {
                  in_win = BigInt.asIntN(64, st) > BigInt.asIntN(64, min_ts) && BigInt.asIntN(64, st) <= BigInt.asIntN(64, ref_ts);
                } else {
                  in_win = BigInt.asIntN(64, st) >= BigInt.asIntN(64, min_ts) && BigInt.asIntN(64, st) <= BigInt.asIntN(64, ref_ts);
                }
                if (in_win) {
                  latest_stale = st;
                }
                _tmp$4 = j + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _bind$2 = best;
            if (_bind$2 === undefined) {
            } else {
              const _Some = _bind$2;
              const _pt = _Some;
              const _bind$3 = latest_stale;
              let is_stale;
              if (_bind$3 === undefined) {
                is_stale = false;
              } else {
                const _Some$2 = _bind$3;
                const _st = _Some$2;
                is_stale = BigInt.asIntN(64, _st) >= BigInt.asIntN(64, _pt.ts_ms);
              }
              if (!is_stale) {
                _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(s.labels, _pt.ts_ms, _pt.value));
              }
            }
            _tmp$2 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(out));
      }
      case 3: {
        const _MatrixSelector = expr$2;
        const _metric$2 = _MatrixSelector._0;
        const _matchers$2 = _MatrixSelector._1;
        const _range_ms = _MatrixSelector._2;
        const _offset_ms$2 = _MatrixSelector._3;
        const _at_ms$2 = _MatrixSelector._4;
        const base_ts$2 = _M0FP211dsju_2dsudo10moonpromql15resolve__at__ts(_at_ms$2, eval_ts_ms, q_start_ms, q_end_ms);
        const end_ts = BigInt.asUintN(64, base_ts$2 - _offset_ms$2);
        const start_ts = BigInt.asUintN(64, end_ts - _range_ms);
        const matched$2 = _M0MP211dsju_2dsudo10moonpromql4Tsdb6select(tsdb, _metric$2, _matchers$2);
        const out$2 = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12MatrixSeriesE([], 0);
        let _tmp$3 = 0;
        while (true) {
          const i = _tmp$3;
          if (i < matched$2.len) {
            if (i < 0 || i >= matched$2.len) {
              $panic();
            }
            const s = matched$2.buf[i];
            const pts = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql6SampleE([], 0);
            let _tmp$4 = 0;
            while (true) {
              const j = _tmp$4;
              if (j < s.samples.len) {
                const _bind$2 = s.samples;
                if (j < 0 || j >= _bind$2.len) {
                  $panic();
                }
                const pt = _bind$2.buf[j];
                let in_win;
                if (range_mode === 0) {
                  in_win = BigInt.asIntN(64, pt.ts_ms) > BigInt.asIntN(64, start_ts) && BigInt.asIntN(64, pt.ts_ms) <= BigInt.asIntN(64, end_ts);
                } else {
                  in_win = BigInt.asIntN(64, pt.ts_ms) >= BigInt.asIntN(64, start_ts) && BigInt.asIntN(64, pt.ts_ms) <= BigInt.asIntN(64, end_ts);
                }
                if (in_win) {
                  _M0MPC15array5Array4pushGlE(pts, pt);
                }
                _tmp$4 = j + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            if (pts.len > 0) {
              _M0MPC15array5Array4pushGlE(out$2, new _M0TP211dsju_2dsudo10moonpromql12MatrixSeries(s.labels, pts));
            }
            _tmp$3 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Matrix(out$2));
      }
      case 4: {
        const _SubqueryExpr = expr$2;
        const _inner$3 = _SubqueryExpr._0;
        const _range_ms$2 = _SubqueryExpr._1;
        const _step_ms = _SubqueryExpr._2;
        const _offset_ms$3 = _SubqueryExpr._3;
        const _at_ms$3 = _SubqueryExpr._4;
        const base_ts$3 = _M0FP211dsju_2dsudo10moonpromql15resolve__at__ts(_at_ms$3, eval_ts_ms, q_start_ms, q_end_ms);
        const end_ts$2 = BigInt.asUintN(64, base_ts$3 - _offset_ms$3);
        const raw_start = BigInt.asUintN(64, end_ts$2 - _range_ms$2);
        const step = BigInt.asIntN(64, _step_ms) > BigInt.asIntN(64, 0n) ? _step_ms : BigInt.asIntN(64, eval_interval_ms) > BigInt.asIntN(64, 0n) ? eval_interval_ms : 60000n;
        let aligned_start;
        if (range_mode === 0) {
          aligned_start = _M0FP211dsju_2dsudo10moonpromql14ceil__to__step(BigInt.asUintN(64, raw_start + 1n), step);
        } else {
          aligned_start = _M0FP211dsju_2dsudo10moonpromql14ceil__to__step(raw_start, step);
        }
        const outer_start = BigInt.asUintN(64, q_start_ms) === BigInt.asUintN(64, _M0FP211dsju_2dsudo10moonpromql22unset__bound__sentinel) ? eval_ts_ms : q_start_ms;
        const outer_end = BigInt.asUintN(64, q_end_ms) === BigInt.asUintN(64, _M0FP211dsju_2dsudo10moonpromql22unset__bound__sentinel) ? eval_ts_ms : q_end_ms;
        const _bind$2 = _M0FP211dsju_2dsudo10moonpromql16eval__range__ctx(tsdb, _inner$3, aligned_start, end_ts$2, step, lookback_ms, eval_interval_ms, range_mode, outer_start, outer_end);
        let _tmp$4;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _tmp$4 = _ok._0;
        } else {
          return _bind$2;
        }
        return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Matrix(_tmp$4));
      }
      case 6: {
        const _BinaryExpr = expr$2;
        const _op$2 = _BinaryExpr._0;
        const _lhs_expr = _BinaryExpr._1;
        const _rhs_expr = _BinaryExpr._2;
        const _m = _BinaryExpr._3;
        const _bind$3 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, _lhs_expr, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
        let lv;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          lv = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, _rhs_expr, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
        let rv;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          rv = _ok._0;
        } else {
          return _bind$4;
        }
        _L$2: {
          switch (lv.$tag) {
            case 0: {
              const _Scalar = lv;
              const _a = _Scalar._0;
              switch (rv.$tag) {
                case 0: {
                  const _Scalar$2 = rv;
                  const _b = _Scalar$2._0;
                  return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Scalar(_M0FP211dsju_2dsudo10moonpromql19eval__scalar__binop(_op$2, _a, _b)));
                }
                case 2: {
                  const _Vector = rv;
                  const _vs = _Vector._0;
                  const out$3 = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
                  let _tmp$5 = 0;
                  while (true) {
                    const i = _tmp$5;
                    if (i < _vs.len) {
                      if (i < 0 || i >= _vs.len) {
                        $panic();
                      }
                      const s = _vs.buf[i];
                      if (_M0MP211dsju_2dsudo10moonpromql5BinOp14is__comparison(_op$2)) {
                        const ok = _M0FP211dsju_2dsudo10moonpromql11cmp__passes(_op$2, _a, s.value);
                        if (_m.return_bool) {
                          _M0MPC15array5Array4pushGlE(out$3, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_M0MP211dsju_2dsudo10moonpromql6Labels4drop(s.labels, "__name__"), eval_ts_ms, ok ? 1 : 0));
                        } else {
                          if (ok) {
                            _M0MPC15array5Array4pushGlE(out$3, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(s.labels, eval_ts_ms, s.value));
                          }
                        }
                      } else {
                        _M0MPC15array5Array4pushGlE(out$3, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_M0MP211dsju_2dsudo10moonpromql6Labels4drop(s.labels, "__name__"), eval_ts_ms, _M0FP211dsju_2dsudo10moonpromql19eval__scalar__binop(_op$2, _a, s.value)));
                      }
                      _tmp$5 = i + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(out$3));
                }
                default: {
                  break _L$2;
                }
              }
            }
            case 2: {
              const _Vector$2 = lv;
              const _vs$2 = _Vector$2._0;
              switch (rv.$tag) {
                case 0: {
                  const _Scalar$3 = rv;
                  const _b$2 = _Scalar$3._0;
                  const out$4 = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
                  let _tmp$6 = 0;
                  while (true) {
                    const i = _tmp$6;
                    if (i < _vs$2.len) {
                      if (i < 0 || i >= _vs$2.len) {
                        $panic();
                      }
                      const s = _vs$2.buf[i];
                      if (_M0MP211dsju_2dsudo10moonpromql5BinOp14is__comparison(_op$2)) {
                        const ok = _M0FP211dsju_2dsudo10moonpromql11cmp__passes(_op$2, s.value, _b$2);
                        if (_m.return_bool) {
                          _M0MPC15array5Array4pushGlE(out$4, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_M0MP211dsju_2dsudo10moonpromql6Labels4drop(s.labels, "__name__"), eval_ts_ms, ok ? 1 : 0));
                        } else {
                          if (ok) {
                            _M0MPC15array5Array4pushGlE(out$4, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(s.labels, eval_ts_ms, s.value));
                          }
                        }
                      } else {
                        _M0MPC15array5Array4pushGlE(out$4, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_M0MP211dsju_2dsudo10moonpromql6Labels4drop(s.labels, "__name__"), eval_ts_ms, _M0FP211dsju_2dsudo10moonpromql19eval__scalar__binop(_op$2, s.value, _b$2)));
                      }
                      _tmp$6 = i + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(out$4));
                }
                case 2: {
                  const _Vector$3 = rv;
                  const _rvec = _Vector$3._0;
                  const _bind$5 = _M0FP211dsju_2dsudo10moonpromql19eval__vector__binop(_op$2, _vs$2, _rvec, _m, eval_ts_ms);
                  let _tmp$7;
                  if (_bind$5.$tag === 1) {
                    const _ok = _bind$5;
                    _tmp$7 = _ok._0;
                  } else {
                    return _bind$5;
                  }
                  return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(_tmp$7));
                }
                default: {
                  break _L$2;
                }
              }
            }
            default: {
              break _L$2;
            }
          }
        }
        return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("binary operation requires scalar or instant vector operands"));
      }
      case 7: {
        const _AggregateExpr = expr$2;
        const _op$3 = _AggregateExpr._0;
        const _inner$4 = _AggregateExpr._1;
        const _param_expr = _AggregateExpr._2;
        const _grouping = _AggregateExpr._3;
        const _bind$5 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, _inner$4, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
        let inner_val;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          inner_val = _ok._0;
        } else {
          return _bind$5;
        }
        let samples;
        if (inner_val.$tag === 2) {
          const _Vector = inner_val;
          samples = _Vector._0;
        } else {
          return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("aggregation requires an instant vector"));
        }
        let param_val;
        if (_param_expr === undefined) {
          param_val = undefined;
        } else {
          const _Some = _param_expr;
          const _pe = _Some;
          const _bind$6 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, _pe, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            param_val = _ok._0;
          } else {
            return _bind$6;
          }
        }
        const _bind$6 = _M0FP211dsju_2dsudo10moonpromql17eval__aggregation(_op$3, samples, param_val, _grouping, eval_ts_ms);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(_tmp$5));
      }
      default: {
        const _CallExpr = expr$2;
        const _name = _CallExpr._0;
        const _args = _CallExpr._1;
        return _M0FP211dsju_2dsudo10moonpromql20eval__function__call(tsdb, _name, _args, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
      }
    }
  }
}
function _M0FP211dsju_2dsudo10moonpromql20eval__function__call(tsdb, name, args, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms) {
  if (name === "time") {
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Scalar($f64_convert_i64(BigInt.asIntN(64, eval_ts_ms)) / 1000));
  }
  if (name === "pi") {
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(_M0FP211dsju_2dsudo10moonpromql20eval__function__callN6constrS3734);
  }
  if (name === "timestamp") {
    if (args.len !== 1) {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("timestamp() expects 1 argument"));
    }
    if (0 >= args.len) {
      $panic();
    }
    const _bind = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[0], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let vec;
    if (_bind$2.$tag === 2) {
      const _Vector = _bind$2;
      vec = _Vector._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("timestamp() expects instant vector"));
    }
    const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < vec.len) {
        if (i < 0 || i >= vec.len) {
          $panic();
        }
        const _tmp$2 = _M0MP211dsju_2dsudo10moonpromql6Labels4drop(vec.buf[i].labels, "__name__");
        if (i < 0 || i >= vec.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_tmp$2, eval_ts_ms, $f64_convert_i64(BigInt.asIntN(64, vec.buf[i].ts_ms)) / 1000));
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(out));
  }
  if (name === "year" || (name === "month" || (name === "day_of_month" || (name === "day_of_week" || (name === "days_in_month" || (name === "hour" || name === "minute")))))) {
    let input_samples;
    if (args.len === 0) {
      input_samples = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_M0MP211dsju_2dsudo10moonpromql6Labels5empty(), eval_ts_ms, $f64_convert_i64(BigInt.asIntN(64, eval_ts_ms)) / 1000)], 1);
    } else {
      if (args.len === 1) {
        if (0 >= args.len) {
          $panic();
        }
        const _bind = _M0FP211dsju_2dsudo10moonpromql21eval__instant_2einner(tsdb, args.buf[0], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode);
        let _bind$2;
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _bind$2 = _ok._0;
        } else {
          return _bind;
        }
        if (_bind$2.$tag === 2) {
          const _Vector = _bind$2;
          input_samples = _Vector._0;
        } else {
          return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError(`${name}() expects instant vector argument`));
        }
      } else {
        return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError(`${name}() expects 0 or 1 argument`));
      }
    }
    const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < input_samples.len) {
        if (i < 0 || i >= input_samples.len) {
          $panic();
        }
        const s = input_samples.buf[i];
        const _bind = _M0FP211dsju_2dsudo10moonpromql13unix__to__utc(s.value);
        const _y = _bind._0;
        const _m = _bind._1;
        const _d = _bind._2;
        const _dow = _bind._3;
        const _h = _bind._4;
        const _min = _bind._5;
        const _dim = _bind._6;
        let res;
        switch (name) {
          case "year": {
            res = _y + 0;
            break;
          }
          case "month": {
            res = _m + 0;
            break;
          }
          case "day_of_month": {
            res = _d + 0;
            break;
          }
          case "day_of_week": {
            res = _dow + 0;
            break;
          }
          case "days_in_month": {
            res = _dim + 0;
            break;
          }
          case "hour": {
            res = _h + 0;
            break;
          }
          case "minute": {
            res = _min + 0;
            break;
          }
          default: {
            res = 0;
          }
        }
        _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_M0MP211dsju_2dsudo10moonpromql6Labels4drop(s.labels, "__name__"), eval_ts_ms, res));
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(out));
  }
  if (name === "holt_winters" || name === "double_exponential_smoothing") {
    if (args.len !== 3) {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError(`${name}() expects 3 arguments: (range-vector, sf, tf)`));
    }
    if (0 >= args.len) {
      $panic();
    }
    const _bind = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[0], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let matrix;
    if (_bind$2.$tag === 3) {
      const _Matrix = _bind$2;
      matrix = _Matrix._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError(`${name}() arg 1 must be range vector`));
    }
    if (1 >= args.len) {
      $panic();
    }
    const _bind$3 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[1], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let sf;
    if (_bind$4.$tag === 0) {
      const _Scalar = _bind$4;
      sf = _Scalar._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError(`${name}() sf must be scalar`));
    }
    if (2 >= args.len) {
      $panic();
    }
    const _bind$5 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[2], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$6;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _bind$6 = _ok._0;
    } else {
      return _bind$5;
    }
    let tf;
    if (_bind$6.$tag === 0) {
      const _Scalar = _bind$6;
      tf = _Scalar._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError(`${name}() tf must be scalar`));
    }
    if (sf <= 0 || (sf >= 1 || (tf <= 0 || tf >= 1))) {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError(`${name}() requires 0 < sf < 1 and 0 < tf < 1`));
    }
    const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < matrix.len) {
        _L: {
          if (i < 0 || i >= matrix.len) {
            $panic();
          }
          const pts = matrix.buf[i].samples;
          if (pts.len < 2) {
            break _L;
          }
          if (0 >= pts.len) {
            $panic();
          }
          let s_val = pts.buf[0].value;
          if (1 >= pts.len) {
            $panic();
          }
          const _tmp$2 = pts.buf[1].value;
          if (0 >= pts.len) {
            $panic();
          }
          let b_val = _tmp$2 - pts.buf[0].value;
          let _tmp$3 = 1;
          while (true) {
            const j = _tmp$3;
            if (j < pts.len) {
              const prev_s = s_val;
              if (j < 0 || j >= pts.len) {
                $panic();
              }
              s_val = sf * pts.buf[j].value + (1 - sf) * (prev_s + b_val);
              b_val = tf * (s_val - prev_s) + (1 - tf) * b_val;
              _tmp$3 = j + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (i < 0 || i >= matrix.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_M0MP211dsju_2dsudo10moonpromql6Labels4drop(matrix.buf[i].labels, "__name__"), eval_ts_ms, s_val));
          break _L;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(out));
  }
  if (name === "predict_linear") {
    if (args.len !== 2) {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("predict_linear() expects 2 arguments"));
    }
    if (0 >= args.len) {
      $panic();
    }
    const _bind = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[0], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let matrix;
    if (_bind$2.$tag === 3) {
      const _Matrix = _bind$2;
      matrix = _Matrix._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("predict_linear() arg 1 must be range vector"));
    }
    if (1 >= args.len) {
      $panic();
    }
    const _bind$3 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[1], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let horizon_s;
    if (_bind$4.$tag === 0) {
      const _Scalar = _bind$4;
      horizon_s = _Scalar._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("predict_linear() arg 2 must be scalar seconds"));
    }
    const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < matrix.len) {
        _L: {
          if (i < 0 || i >= matrix.len) {
            $panic();
          }
          const pts = matrix.buf[i].samples;
          if (pts.len < 2) {
            break _L;
          }
          const t_ref = $f64_convert_i64(BigInt.asIntN(64, eval_ts_ms)) / 1000;
          const n = pts.len + 0;
          let sx = 0;
          let sy = 0;
          let sxx = 0;
          let sxy = 0;
          let _tmp$2 = 0;
          while (true) {
            const j = _tmp$2;
            if (j < pts.len) {
              if (j < 0 || j >= pts.len) {
                $panic();
              }
              const x = $f64_convert_i64(BigInt.asIntN(64, pts.buf[j].ts_ms)) / 1000 - t_ref;
              if (j < 0 || j >= pts.len) {
                $panic();
              }
              const y = pts.buf[j].value;
              sx = sx + x;
              sy = sy + y;
              sxx = sxx + x * x;
              sxy = sxy + x * y;
              _tmp$2 = j + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const denom = n * sxx - sx * sx;
          if (denom !== 0) {
            const slope = (n * sxy - sx * sy) / denom;
            const intercept = (sy - slope * sx) / n;
            if (i < 0 || i >= matrix.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_M0MP211dsju_2dsudo10moonpromql6Labels4drop(matrix.buf[i].labels, "__name__"), eval_ts_ms, slope * horizon_s + intercept));
          }
          break _L;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(out));
  }
  if (name === "quantile_over_time") {
    if (args.len !== 2) {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("quantile_over_time() expects 2 arguments"));
    }
    if (0 >= args.len) {
      $panic();
    }
    const _bind = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[0], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let q;
    if (_bind$2.$tag === 0) {
      const _Scalar = _bind$2;
      q = _Scalar._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("quantile_over_time() arg 1 must be scalar"));
    }
    if (1 >= args.len) {
      $panic();
    }
    const _bind$3 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[1], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let matrix;
    if (_bind$4.$tag === 3) {
      const _Matrix = _bind$4;
      matrix = _Matrix._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("quantile_over_time() arg 2 must be range vector"));
    }
    const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < matrix.len) {
        _L: {
          if (i < 0 || i >= matrix.len) {
            $panic();
          }
          const pts = matrix.buf[i].samples;
          if (pts.len === 0) {
            break _L;
          }
          const vals = new _M0TPB5ArrayGdE([], 0);
          let _tmp$2 = 0;
          while (true) {
            const j = _tmp$2;
            if (j < pts.len) {
              if (j < 0 || j >= pts.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGdE(vals, pts.buf[j].value);
              _tmp$2 = j + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (i < 0 || i >= matrix.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_M0MP211dsju_2dsudo10moonpromql6Labels4drop(matrix.buf[i].labels, "__name__"), eval_ts_ms, _M0FP211dsju_2dsudo10moonpromql17compute__quantile(q, vals)));
          break _L;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(out));
  }
  if (name === "vector") {
    if (args.len !== 1) {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("vector() expects 1 argument"));
    }
    if (0 >= args.len) {
      $panic();
    }
    const _bind = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[0], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    if (_bind$2.$tag === 0) {
      const _Scalar = _bind$2;
      const _v = _Scalar._0;
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_M0MP211dsju_2dsudo10moonpromql6Labels5empty(), eval_ts_ms, _v)], 1)));
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("vector() expects scalar argument"));
    }
  }
  if (name === "scalar") {
    if (args.len !== 1) {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("scalar() expects 1 argument"));
    }
    if (0 >= args.len) {
      $panic();
    }
    const _bind = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[0], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    if (_bind$2.$tag === 2) {
      const _Vector = _bind$2;
      const _v = _Vector._0;
      if (_v.len === 1) {
        if (0 >= _v.len) {
          $panic();
        }
        return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Scalar(_v.buf[0].value));
      } else {
        return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Scalar(0 / 0));
      }
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("scalar() expects instant vector"));
    }
  }
  if (name === "absent") {
    if (args.len !== 1) {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("absent() expects 1 argument"));
    }
    if (0 >= args.len) {
      $panic();
    }
    const _bind = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[0], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    if (_bind$2.$tag === 2) {
      const _Vector = _bind$2;
      const _v = _Vector._0;
      if (_v.len > 0) {
        return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0)));
      } else {
        if (0 >= args.len) {
          $panic();
        }
        const lbls = _M0FP211dsju_2dsudo10moonpromql25absent__labels__from__arg(args.buf[0]);
        return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([new _M0TP211dsju_2dsudo10moonpromql12VectorSample(lbls, eval_ts_ms, 1)], 1)));
      }
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("absent() expects instant vector"));
    }
  }
  if (name === "rate" || (name === "increase" || (name === "delta" || (name === "irate" || (name === "idelta" || (name === "deriv" || (name === "changes" || (name === "resets" || (name === "avg_over_time" || (name === "min_over_time" || (name === "max_over_time" || (name === "sum_over_time" || (name === "count_over_time" || (name === "last_over_time" || (name === "present_over_time" || (name === "stddev_over_time" || (name === "stdvar_over_time" || name === "absent_over_time"))))))))))))))))) {
    if (args.len !== 1) {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError(`${name}() expects 1 range-vector argument`));
    }
    if (0 >= args.len) {
      $panic();
    }
    const _bind = _M0FP211dsju_2dsudo10moonpromql24range__bounds__for__expr(args.buf[0], eval_ts_ms, q_start_ms, q_end_ms);
    const _range_start_ms = _bind._0;
    const _range_end_ms = _bind._1;
    if (0 >= args.len) {
      $panic();
    }
    const _bind$2 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[0], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$3;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _bind$3 = _ok._0;
    } else {
      return _bind$2;
    }
    let matrix;
    if (_bind$3.$tag === 3) {
      const _Matrix = _bind$3;
      matrix = _Matrix._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError(`${name}() requires a range vector`));
    }
    if (name === "absent_over_time") {
      if (matrix.len > 0) {
        return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0)));
      }
      if (0 >= args.len) {
        $panic();
      }
      const lbls = _M0FP211dsju_2dsudo10moonpromql25absent__labels__from__arg(args.buf[0]);
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([new _M0TP211dsju_2dsudo10moonpromql12VectorSample(lbls, eval_ts_ms, 1)], 1)));
    }
    const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < matrix.len) {
        _L: {
          if (i < 0 || i >= matrix.len) {
            $panic();
          }
          const s = matrix.buf[i];
          const pts = s.samples;
          if (pts.len === 0) {
            break _L;
          }
          const out_lbl = _M0MP211dsju_2dsudo10moonpromql6Labels4drop(s.labels, "__name__");
          let maybe_val;
          _L$2: {
            _L$3: {
              switch (name) {
                case "rate": {
                  maybe_val = _M0FP211dsju_2dsudo10moonpromql18extrapolated__rate(pts, _range_start_ms, _range_end_ms, true, true);
                  break;
                }
                case "increase": {
                  maybe_val = _M0FP211dsju_2dsudo10moonpromql18extrapolated__rate(pts, _range_start_ms, _range_end_ms, true, false);
                  break;
                }
                case "delta": {
                  maybe_val = _M0FP211dsju_2dsudo10moonpromql18extrapolated__rate(pts, _range_start_ms, _range_end_ms, false, false);
                  break;
                }
                case "irate": {
                  if (pts.len < 2) {
                    maybe_val = _M0DTPC16option6OptionGdE4None__;
                  } else {
                    const _bind$4 = pts.len - 2 | 0;
                    if (_bind$4 < 0 || _bind$4 >= pts.len) {
                      $panic();
                    }
                    const p1 = pts.buf[_bind$4];
                    const _bind$5 = pts.len - 1 | 0;
                    if (_bind$5 < 0 || _bind$5 >= pts.len) {
                      $panic();
                    }
                    const p2 = pts.buf[_bind$5];
                    const dt = $f64_convert_i64(BigInt.asIntN(64, BigInt.asUintN(64, p2.ts_ms - p1.ts_ms))) / 1000;
                    if (dt <= 0) {
                      maybe_val = _M0DTPC16option6OptionGdE4None__;
                    } else {
                      const dv = p2.value < p1.value ? p2.value : p2.value - p1.value;
                      maybe_val = new _M0DTPC16option6OptionGdE4Some(dv / dt);
                    }
                  }
                  break;
                }
                case "idelta": {
                  if (pts.len < 2) {
                    maybe_val = _M0DTPC16option6OptionGdE4None__;
                  } else {
                    const _bind$4 = pts.len - 1 | 0;
                    if (_bind$4 < 0 || _bind$4 >= pts.len) {
                      $panic();
                    }
                    const _tmp$2 = pts.buf[_bind$4].value;
                    const _bind$5 = pts.len - 2 | 0;
                    if (_bind$5 < 0 || _bind$5 >= pts.len) {
                      $panic();
                    }
                    maybe_val = new _M0DTPC16option6OptionGdE4Some(_tmp$2 - pts.buf[_bind$5].value);
                  }
                  break;
                }
                case "deriv": {
                  if (pts.len < 2) {
                    maybe_val = _M0DTPC16option6OptionGdE4None__;
                  } else {
                    if (0 >= pts.len) {
                      $panic();
                    }
                    const t0 = $f64_convert_i64(BigInt.asIntN(64, pts.buf[0].ts_ms)) / 1000;
                    const n = pts.len + 0;
                    let sx = 0;
                    let sy = 0;
                    let sxx = 0;
                    let sxy = 0;
                    let _tmp$2 = 0;
                    while (true) {
                      const j = _tmp$2;
                      if (j < pts.len) {
                        if (j < 0 || j >= pts.len) {
                          $panic();
                        }
                        const x = $f64_convert_i64(BigInt.asIntN(64, pts.buf[j].ts_ms)) / 1000 - t0;
                        if (j < 0 || j >= pts.len) {
                          $panic();
                        }
                        const y = pts.buf[j].value;
                        sx = sx + x;
                        sy = sy + y;
                        sxx = sxx + x * x;
                        sxy = sxy + x * y;
                        _tmp$2 = j + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    const denom = n * sxx - sx * sx;
                    maybe_val = denom === 0 ? _M0DTPC16option6OptionGdE4None__ : new _M0DTPC16option6OptionGdE4Some((n * sxy - sx * sy) / denom);
                  }
                  break;
                }
                case "changes": {
                  let cnt = 0;
                  let _tmp$2 = 1;
                  while (true) {
                    const j = _tmp$2;
                    if (j < pts.len) {
                      if (j < 0 || j >= pts.len) {
                        $panic();
                      }
                      const _tmp$3 = pts.buf[j].value;
                      const _bind$4 = j - 1 | 0;
                      if (_bind$4 < 0 || _bind$4 >= pts.len) {
                        $panic();
                      }
                      if (_tmp$3 !== pts.buf[_bind$4].value) {
                        cnt = cnt + 1 | 0;
                      }
                      _tmp$2 = j + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  maybe_val = new _M0DTPC16option6OptionGdE4Some(cnt + 0);
                  break;
                }
                case "resets": {
                  let cnt$2 = 0;
                  let _tmp$3 = 1;
                  while (true) {
                    const j = _tmp$3;
                    if (j < pts.len) {
                      if (j < 0 || j >= pts.len) {
                        $panic();
                      }
                      const _tmp$4 = pts.buf[j].value;
                      const _bind$4 = j - 1 | 0;
                      if (_bind$4 < 0 || _bind$4 >= pts.len) {
                        $panic();
                      }
                      if (_tmp$4 < pts.buf[_bind$4].value) {
                        cnt$2 = cnt$2 + 1 | 0;
                      }
                      _tmp$3 = j + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  maybe_val = new _M0DTPC16option6OptionGdE4Some(cnt$2 + 0);
                  break;
                }
                case "sum_over_time": {
                  let acc = 0;
                  let _tmp$4 = 0;
                  while (true) {
                    const j = _tmp$4;
                    if (j < pts.len) {
                      const _tmp$5 = acc;
                      if (j < 0 || j >= pts.len) {
                        $panic();
                      }
                      acc = _tmp$5 + pts.buf[j].value;
                      _tmp$4 = j + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  maybe_val = new _M0DTPC16option6OptionGdE4Some(acc);
                  break;
                }
                case "avg_over_time": {
                  let acc$2 = 0;
                  let _tmp$5 = 0;
                  while (true) {
                    const j = _tmp$5;
                    if (j < pts.len) {
                      const _tmp$6 = acc$2;
                      if (j < 0 || j >= pts.len) {
                        $panic();
                      }
                      acc$2 = _tmp$6 + pts.buf[j].value;
                      _tmp$5 = j + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  maybe_val = new _M0DTPC16option6OptionGdE4Some(acc$2 / (pts.len + 0));
                  break;
                }
                case "min_over_time": {
                  if (0 >= pts.len) {
                    $panic();
                  }
                  let best = pts.buf[0].value;
                  let _tmp$6 = 1;
                  while (true) {
                    const j = _tmp$6;
                    if (j < pts.len) {
                      let _tmp$7;
                      const _p = best;
                      if (_p !== _p) {
                        _tmp$7 = true;
                      } else {
                        let _tmp$8;
                        if (j < 0 || j >= pts.len) {
                          $panic();
                        }
                        const _p$2 = pts.buf[j].value;
                        if (!(_p$2 !== _p$2)) {
                          if (j < 0 || j >= pts.len) {
                            $panic();
                          }
                          _tmp$8 = pts.buf[j].value < best;
                        } else {
                          _tmp$8 = false;
                        }
                        _tmp$7 = _tmp$8;
                      }
                      if (_tmp$7) {
                        if (j < 0 || j >= pts.len) {
                          $panic();
                        }
                        best = pts.buf[j].value;
                      }
                      _tmp$6 = j + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  maybe_val = new _M0DTPC16option6OptionGdE4Some(best);
                  break;
                }
                case "max_over_time": {
                  if (0 >= pts.len) {
                    $panic();
                  }
                  let best$2 = pts.buf[0].value;
                  let _tmp$7 = 1;
                  while (true) {
                    const j = _tmp$7;
                    if (j < pts.len) {
                      let _tmp$8;
                      const _p = best$2;
                      if (_p !== _p) {
                        _tmp$8 = true;
                      } else {
                        let _tmp$9;
                        if (j < 0 || j >= pts.len) {
                          $panic();
                        }
                        const _p$2 = pts.buf[j].value;
                        if (!(_p$2 !== _p$2)) {
                          if (j < 0 || j >= pts.len) {
                            $panic();
                          }
                          _tmp$9 = pts.buf[j].value > best$2;
                        } else {
                          _tmp$9 = false;
                        }
                        _tmp$8 = _tmp$9;
                      }
                      if (_tmp$8) {
                        if (j < 0 || j >= pts.len) {
                          $panic();
                        }
                        best$2 = pts.buf[j].value;
                      }
                      _tmp$7 = j + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  maybe_val = new _M0DTPC16option6OptionGdE4Some(best$2);
                  break;
                }
                case "count_over_time": {
                  maybe_val = new _M0DTPC16option6OptionGdE4Some(pts.len + 0);
                  break;
                }
                case "last_over_time": {
                  const _bind$4 = pts.len - 1 | 0;
                  if (_bind$4 < 0 || _bind$4 >= pts.len) {
                    $panic();
                  }
                  maybe_val = new _M0DTPC16option6OptionGdE4Some(pts.buf[_bind$4].value);
                  break;
                }
                case "present_over_time": {
                  maybe_val = _M0FP211dsju_2dsudo10moonpromql20eval__function__callN6constrS3735;
                  break;
                }
                case "stddev_over_time": {
                  break _L$3;
                }
                case "stdvar_over_time": {
                  break _L$3;
                }
                default: {
                  maybe_val = _M0DTPC16option6OptionGdE4None__;
                }
              }
              break _L$2;
            }
            let mean = 0;
            let _tmp$2 = 0;
            while (true) {
              const j = _tmp$2;
              if (j < pts.len) {
                const _tmp$3 = mean;
                if (j < 0 || j >= pts.len) {
                  $panic();
                }
                mean = _tmp$3 + pts.buf[j].value;
                _tmp$2 = j + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            mean = mean / (pts.len + 0);
            let var_acc = 0;
            let _tmp$3 = 0;
            while (true) {
              const j = _tmp$3;
              if (j < pts.len) {
                if (j < 0 || j >= pts.len) {
                  $panic();
                }
                const d = pts.buf[j].value - mean;
                var_acc = var_acc + d * d;
                _tmp$3 = j + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const variance = var_acc / (pts.len + 0);
            maybe_val = new _M0DTPC16option6OptionGdE4Some(name === "stddev_over_time" ? Math.sqrt(variance) : variance);
          }
          if (maybe_val.$tag === 1) {
            const _Some = maybe_val;
            const _v = _Some._0;
            _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(out_lbl, eval_ts_ms, _v));
          }
          break _L;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(out));
  }
  if (name === "histogram_quantile") {
    if (args.len !== 2) {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("histogram_quantile() expects 2 arguments"));
    }
    if (0 >= args.len) {
      $panic();
    }
    const _bind = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[0], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let q;
    if (_bind$2.$tag === 0) {
      const _Scalar = _bind$2;
      q = _Scalar._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("histogram_quantile() first arg must be scalar"));
    }
    if (1 >= args.len) {
      $panic();
    }
    const _bind$3 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[1], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let vec;
    if (_bind$4.$tag === 2) {
      const _Vector = _bind$4;
      vec = _Vector._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("histogram_quantile() second arg must be instant vector"));
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(_M0FP211dsju_2dsudo10moonpromql25eval__histogram__quantile(q, vec, eval_ts_ms)));
  }
  if (name === "clamp") {
    if (args.len !== 3) {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("clamp() expects 3 arguments"));
    }
    if (0 >= args.len) {
      $panic();
    }
    const _bind = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[0], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let vec;
    if (_bind$2.$tag === 2) {
      const _Vector = _bind$2;
      vec = _Vector._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("clamp() expects instant vector"));
    }
    if (1 >= args.len) {
      $panic();
    }
    const _bind$3 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[1], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let lo;
    if (_bind$4.$tag === 0) {
      const _Scalar = _bind$4;
      lo = _Scalar._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("clamp() min must be scalar"));
    }
    if (2 >= args.len) {
      $panic();
    }
    const _bind$5 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[2], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$6;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _bind$6 = _ok._0;
    } else {
      return _bind$5;
    }
    let hi;
    if (_bind$6.$tag === 0) {
      const _Scalar = _bind$6;
      hi = _Scalar._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("clamp() max must be scalar"));
    }
    const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < vec.len) {
        if (i < 0 || i >= vec.len) {
          $panic();
        }
        let v = vec.buf[i].value;
        if (v < lo) {
          v = lo;
        }
        if (v > hi) {
          v = hi;
        }
        if (i < 0 || i >= vec.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_M0MP211dsju_2dsudo10moonpromql6Labels4drop(vec.buf[i].labels, "__name__"), eval_ts_ms, v));
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(out));
  }
  if (name === "clamp_min" || name === "clamp_max") {
    if (args.len !== 2) {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError(`${name}() expects 2 arguments`));
    }
    if (0 >= args.len) {
      $panic();
    }
    const _bind = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[0], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let vec;
    if (_bind$2.$tag === 2) {
      const _Vector = _bind$2;
      vec = _Vector._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError(`${name}() expects instant vector`));
    }
    if (1 >= args.len) {
      $panic();
    }
    const _bind$3 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[1], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let bound;
    if (_bind$4.$tag === 0) {
      const _Scalar = _bind$4;
      bound = _Scalar._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError(`${name}() bound must be scalar`));
    }
    const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < vec.len) {
        let v;
        if (name === "clamp_min") {
          if (i < 0 || i >= vec.len) {
            $panic();
          }
          if (vec.buf[i].value < bound) {
            v = bound;
          } else {
            if (i < 0 || i >= vec.len) {
              $panic();
            }
            v = vec.buf[i].value;
          }
        } else {
          if (i < 0 || i >= vec.len) {
            $panic();
          }
          if (vec.buf[i].value > bound) {
            v = bound;
          } else {
            if (i < 0 || i >= vec.len) {
              $panic();
            }
            v = vec.buf[i].value;
          }
        }
        if (i < 0 || i >= vec.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_M0MP211dsju_2dsudo10moonpromql6Labels4drop(vec.buf[i].labels, "__name__"), eval_ts_ms, v));
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(out));
  }
  if (name === "label_replace") {
    if (args.len !== 5) {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("label_replace() expects 5 arguments"));
    }
    if (0 >= args.len) {
      $panic();
    }
    const _bind = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[0], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let vec;
    if (_bind$2.$tag === 2) {
      const _Vector = _bind$2;
      vec = _Vector._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("label_replace() arg 1 must be instant vector"));
    }
    if (1 >= args.len) {
      $panic();
    }
    const _bind$3 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[1], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let dst;
    if (_bind$4.$tag === 1) {
      const _StrVal = _bind$4;
      dst = _StrVal._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("label_replace() dst_label must be string"));
    }
    if (2 >= args.len) {
      $panic();
    }
    const _bind$5 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[2], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$6;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _bind$6 = _ok._0;
    } else {
      return _bind$5;
    }
    let rep;
    if (_bind$6.$tag === 1) {
      const _StrVal = _bind$6;
      rep = _StrVal._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("label_replace() replacement must be string"));
    }
    if (3 >= args.len) {
      $panic();
    }
    const _bind$7 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[3], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$8;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _bind$8 = _ok._0;
    } else {
      return _bind$7;
    }
    let src;
    if (_bind$8.$tag === 1) {
      const _StrVal = _bind$8;
      src = _StrVal._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("label_replace() src_label must be string"));
    }
    if (4 >= args.len) {
      $panic();
    }
    const _bind$9 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[4], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$10;
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _bind$10 = _ok._0;
    } else {
      return _bind$9;
    }
    let pat;
    if (_bind$10.$tag === 1) {
      const _StrVal = _bind$10;
      pat = _StrVal._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("label_replace() regex must be string"));
    }
    const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < vec.len) {
        if (i < 0 || i >= vec.len) {
          $panic();
        }
        const s = vec.buf[i];
        const src_val = _M0MP211dsju_2dsudo10moonpromql6Labels3get(s.labels, src);
        const _bind$11 = _M0FP211dsju_2dsudo10moonpromql20regex__replace__full(pat, src_val, rep);
        let new_lbls;
        if (_bind$11 === undefined) {
          new_lbls = s.labels;
        } else {
          const _Some = _bind$11;
          const _v = _Some;
          new_lbls = _M0MP211dsju_2dsudo10moonpromql6Labels3set(s.labels, dst, _v);
        }
        _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(new_lbls, eval_ts_ms, s.value));
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(out));
  }
  if (name === "label_join") {
    if (args.len < 4) {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("label_join() expects at least 4 arguments"));
    }
    if (0 >= args.len) {
      $panic();
    }
    const _bind = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[0], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let vec;
    if (_bind$2.$tag === 2) {
      const _Vector = _bind$2;
      vec = _Vector._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("label_join() arg 1 must be instant vector"));
    }
    if (1 >= args.len) {
      $panic();
    }
    const _bind$3 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[1], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let dst;
    if (_bind$4.$tag === 1) {
      const _StrVal = _bind$4;
      dst = _StrVal._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("label_join() dst_label must be string"));
    }
    if (2 >= args.len) {
      $panic();
    }
    const _bind$5 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[2], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$6;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _bind$6 = _ok._0;
    } else {
      return _bind$5;
    }
    let sep;
    if (_bind$6.$tag === 1) {
      const _StrVal = _bind$6;
      sep = _StrVal._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("label_join() separator must be string"));
    }
    const srcs = new _M0TPB5ArrayGsE([], 0);
    let _tmp = 3;
    while (true) {
      const k = _tmp;
      if (k < args.len) {
        if (k < 0 || k >= args.len) {
          $panic();
        }
        const _bind$7 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[k], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
        let _bind$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _bind$8 = _ok._0;
        } else {
          return _bind$7;
        }
        if (_bind$8.$tag === 1) {
          const _StrVal = _bind$8;
          const _s = _StrVal._0;
          _M0MPC15array5Array4pushGlE(srcs, _s);
        } else {
          return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("label_join() src_label must be string"));
        }
        _tmp = k + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < vec.len) {
        const vals = new _M0TPB5ArrayGsE([], 0);
        let _tmp$3 = 0;
        while (true) {
          const k = _tmp$3;
          if (k < srcs.len) {
            if (i < 0 || i >= vec.len) {
              $panic();
            }
            const _tmp$4 = vec.buf[i].labels;
            if (k < 0 || k >= srcs.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGlE(vals, _M0MP211dsju_2dsudo10moonpromql6Labels3get(_tmp$4, srcs.buf[k]));
            _tmp$3 = k + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (i < 0 || i >= vec.len) {
          $panic();
        }
        const _tmp$4 = _M0MP211dsju_2dsudo10moonpromql6Labels3set(vec.buf[i].labels, dst, _M0FP211dsju_2dsudo10moonpromql13join__strings(vals, sep));
        if (i < 0 || i >= vec.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_tmp$4, eval_ts_ms, vec.buf[i].value));
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(out));
  }
  if (name === "sort" || name === "sort_desc") {
    if (args.len !== 1) {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError(`${name}() expects 1 argument`));
    }
    if (0 >= args.len) {
      $panic();
    }
    const _bind = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[0], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let vec;
    if (_bind$2.$tag === 2) {
      const _Vector = _bind$2;
      const _v = _Vector._0;
      vec = _M0MPC15array5Array4copyGRP211dsju_2dsudo10moonpromql12ExprTestCaseE(_v);
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError(`${name}() expects instant vector`));
    }
    if (name === "sort") {
      _M0MPC15array5Array8sort__byGlE(vec, (a, b) => $compare_float(a.value, b.value));
    } else {
      _M0MPC15array5Array8sort__byGlE(vec, (a, b) => $compare_float(b.value, a.value));
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(vec));
  }
  if (name === "abs" || (name === "ceil" || (name === "floor" || (name === "round" || (name === "sqrt" || (name === "exp" || (name === "ln" || (name === "log2" || (name === "log10" || (name === "sgn" || (name === "sin" || (name === "cos" || (name === "tan" || (name === "deg" || name === "rad")))))))))))))) {
    if (args.len < 1) {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError(`${name}() expects at least 1 argument`));
    }
    if (0 >= args.len) {
      $panic();
    }
    const _bind = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[0], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let vec;
    if (_bind$2.$tag === 2) {
      const _Vector = _bind$2;
      vec = _Vector._0;
    } else {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError(`${name}() expects instant vector`));
    }
    let to_nearest;
    if (name === "round" && args.len === 2) {
      if (1 >= args.len) {
        $panic();
      }
      const _bind$3 = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, args.buf[1], eval_ts_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        return _bind$3;
      }
      if (_bind$4.$tag === 0) {
        const _Scalar = _bind$4;
        to_nearest = _Scalar._0;
      } else {
        to_nearest = 1;
      }
    } else {
      to_nearest = 1;
    }
    const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < vec.len) {
        if (i < 0 || i >= vec.len) {
          $panic();
        }
        const x = vec.buf[i].value;
        let y;
        switch (name) {
          case "abs": {
            y = Math.abs(x);
            break;
          }
          case "ceil": {
            y = _M0MPC16double6Double4ceil(x);
            break;
          }
          case "floor": {
            y = _M0MPC16double6Double5floor(x);
            break;
          }
          case "round": {
            y = _M0MPC16double6Double5round(x / to_nearest) * to_nearest;
            break;
          }
          case "sqrt": {
            y = Math.sqrt(x);
            break;
          }
          case "exp": {
            y = _M0FPC14math3exp(x);
            break;
          }
          case "ln": {
            y = _M0FPC14math2ln(x);
            break;
          }
          case "log2": {
            y = _M0FPC14math4log2(x);
            break;
          }
          case "log10": {
            y = _M0FPC14math5log10(x);
            break;
          }
          case "sgn": {
            y = x > 0 ? 1 : x < 0 ? -1 : 0;
            break;
          }
          case "sin": {
            y = _M0FPC14math3sin(x);
            break;
          }
          case "cos": {
            y = _M0FPC14math3cos(x);
            break;
          }
          case "tan": {
            y = _M0FPC14math3tan(x);
            break;
          }
          case "deg": {
            y = x * 180 / 3.1415926535897931;
            break;
          }
          case "rad": {
            y = x * 3.1415926535897931 / 180;
            break;
          }
          default: {
            y = x;
          }
        }
        if (i < 0 || i >= vec.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_M0MP211dsju_2dsudo10moonpromql6Labels4drop(vec.buf[i].labels, "__name__"), eval_ts_ms, y));
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql5Value6Vector(out));
  }
  return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql5ValueRP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError(`unsupported PromQL function: ${name}`));
}
function _M0FP211dsju_2dsudo10moonpromql16eval__range__ctx(tsdb, expr, start_ms, end_ms, step_ms, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms) {
  if (BigInt.asIntN(64, step_ms) <= BigInt.asIntN(64, 0n)) {
    return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12MatrixSeriesERP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("step_ms must be positive"));
  }
  const sigs = new _M0TPB5ArrayGsE([], 0);
  const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12MatrixSeriesE([], 0);
  let t = start_ms;
  while (true) {
    if (BigInt.asIntN(64, t) <= BigInt.asIntN(64, end_ms)) {
      const _bind = _M0FP211dsju_2dsudo10moonpromql18eval__instant__ctx(tsdb, expr, t, lookback_ms, eval_interval_ms, range_mode, q_start_ms, q_end_ms);
      let val;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        val = _ok._0;
      } else {
        return _bind;
      }
      let pts;
      switch (val.$tag) {
        case 2: {
          const _Vector = val;
          pts = _Vector._0;
          break;
        }
        case 0: {
          const _Scalar = val;
          const _x = _Scalar._0;
          pts = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_M0MP211dsju_2dsudo10moonpromql6Labels5empty(), t, _x)], 1);
          break;
        }
        default: {
          pts = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
        }
      }
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < pts.len) {
          if (i < 0 || i >= pts.len) {
            $panic();
          }
          const p = pts.buf[i];
          const sig = _M0MP211dsju_2dsudo10moonpromql6Labels9signature(p.labels);
          let idx = -1;
          let _tmp$2 = 0;
          while (true) {
            const j = _tmp$2;
            if (j < sigs.len) {
              if (j < 0 || j >= sigs.len) {
                $panic();
              }
              if (sigs.buf[j] === sig) {
                idx = j;
                break;
              }
              _tmp$2 = j + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (idx === -1) {
            _M0MPC15array5Array4pushGlE(sigs, sig);
            _M0MPC15array5Array4pushGlE(out, new _M0TP211dsju_2dsudo10moonpromql12MatrixSeries(p.labels, new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql6SampleE([new _M0TP211dsju_2dsudo10moonpromql6Sample(t, p.value)], 1)));
          } else {
            const _bind$2 = idx;
            if (_bind$2 < 0 || _bind$2 >= out.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGlE(out.buf[_bind$2].samples, new _M0TP211dsju_2dsudo10moonpromql6Sample(t, p.value));
          }
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      t = BigInt.asUintN(64, t + step_ms);
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12MatrixSeriesERP211dsju_2dsudo10moonpromql9EvalErrorE2Ok(out);
}
function _M0FP211dsju_2dsudo10moonpromql14is__hex__digit(ch) {
  return ch >= 48 && ch <= 57 || (ch >= 97 && ch <= 102 || ch >= 65 && ch <= 70);
}
function _M0FP211dsju_2dsudo10moonpromql16is__ident__start(ch) {
  return ch >= 97 && ch <= 122 || (ch >= 65 && ch <= 90 || (ch === 95 || ch === 58));
}
function _M0FP211dsju_2dsudo10moonpromql19is__ident__continue(ch) {
  return _M0FP211dsju_2dsudo10moonpromql16is__ident__start(ch) || ch >= 48 && ch <= 57;
}
function _M0FP211dsju_2dsudo10moonpromql8tokenize(input) {
  const chars = _M0MPC16string6String9to__array(input);
  const len = chars.len;
  const tokens = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql5TokenE([], 0);
  let i = 0;
  while (true) {
    if (i < len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const ch = chars.buf[_bind];
      if (ch === 32 || (ch === 9 || (ch === 13 || ch === 10))) {
        i = i + 1 | 0;
        continue;
      }
      if (ch === 35) {
        while (true) {
          let _tmp;
          if (i < len) {
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            _tmp = chars.buf[_bind$2] !== 10;
          } else {
            _tmp = false;
          }
          if (_tmp) {
            i = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        continue;
      }
      const start = i;
      if (ch === 34 || ch === 39) {
        i = i + 1 | 0;
        const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        let closed = false;
        while (true) {
          if (i < len) {
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            const c = chars.buf[_bind$2];
            if (c === 92) {
              i = i + 1 | 0;
              if (i >= len) {
                return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql5TokenERP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(start, "unterminated escape sequence"));
              }
              const _bind$3 = i;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              const _bind$4 = chars.buf[_bind$3];
              switch (_bind$4) {
                case 110: {
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
                  break;
                }
                case 116: {
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
                  break;
                }
                case 114: {
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, 13);
                  break;
                }
                case 92: {
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, 92);
                  break;
                }
                case 34: {
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
                  break;
                }
                case 39: {
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, 39);
                  break;
                }
                default: {
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, 92);
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, _bind$4);
                }
              }
              i = i + 1 | 0;
            } else {
              if (c === ch) {
                i = i + 1 | 0;
                closed = true;
                break;
              } else {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
                i = i + 1 | 0;
              }
            }
            continue;
          } else {
            break;
          }
        }
        if (!closed) {
          return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql5TokenERP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(start, "unterminated string literal"));
        }
        _M0MPC15array5Array4pushGlE(tokens, new _M0TP211dsju_2dsudo10moonpromql5Token(new _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Str(buf.val), start));
        continue;
      }
      if (ch === 96) {
        i = i + 1 | 0;
        const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        let closed = false;
        while (true) {
          if (i < len) {
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$2] === 96) {
              i = i + 1 | 0;
              closed = true;
              break;
            }
            const _bind$3 = i;
            if (_bind$3 < 0 || _bind$3 >= chars.len) {
              $panic();
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, chars.buf[_bind$3]);
            i = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (!closed) {
          return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql5TokenERP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(start, "unterminated raw string literal"));
        }
        _M0MPC15array5Array4pushGlE(tokens, new _M0TP211dsju_2dsudo10moonpromql5Token(new _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Str(buf.val), start));
        continue;
      }
      let _tmp;
      if (ch >= 48 && ch <= 57) {
        _tmp = true;
      } else {
        let _tmp$2;
        if (ch === 46) {
          let _tmp$3;
          if ((i + 1 | 0) < len) {
            const _bind$2 = i + 1 | 0;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            const _p = chars.buf[_bind$2];
            _tmp$3 = _p >= 48 && _p <= 57;
          } else {
            _tmp$3 = false;
          }
          _tmp$2 = _tmp$3;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      }
      if (_tmp) {
        let _tmp$2;
        if (ch === 48) {
          let _tmp$3;
          if ((i + 1 | 0) < len) {
            let _tmp$4;
            const _bind$2 = i + 1 | 0;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$2] === 120) {
              _tmp$4 = true;
            } else {
              const _bind$3 = i + 1 | 0;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              _tmp$4 = chars.buf[_bind$3] === 88;
            }
            _tmp$3 = _tmp$4;
          } else {
            _tmp$3 = false;
          }
          _tmp$2 = _tmp$3;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          i = i + 2 | 0;
          while (true) {
            let _tmp$3;
            if (i < len) {
              const _bind$2 = i;
              if (_bind$2 < 0 || _bind$2 >= chars.len) {
                $panic();
              }
              _tmp$3 = _M0FP211dsju_2dsudo10moonpromql14is__hex__digit(chars.buf[_bind$2]);
            } else {
              _tmp$3 = false;
            }
            if (_tmp$3) {
              i = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _bind$2 = i;
          const _bind$3 = chars.len;
          const _bind$4 = start < 0 ? 0 : start > _bind$3 ? _bind$3 : start;
          const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$3 ? _bind$3 : _bind$2;
          const lex = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$4, _bind$5 > _bind$4 ? _bind$5 : _bind$4));
          const _bind$6 = _M0FP211dsju_2dsudo10moonpromql17parse__float__str(lex, start);
          let _tmp$3;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$3 = _ok._0;
          } else {
            return _bind$6;
          }
          _M0MPC15array5Array4pushGlE(tokens, new _M0TP211dsju_2dsudo10moonpromql5Token(new _M0DTP211dsju_2dsudo10moonpromql9TokenKind6Number(_tmp$3), start));
          continue;
        }
        let j = i;
        while (true) {
          let _tmp$3;
          if (j < len) {
            const _bind$2 = j;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            const _p = chars.buf[_bind$2];
            _tmp$3 = _p >= 48 && _p <= 57;
          } else {
            _tmp$3 = false;
          }
          if (_tmp$3) {
            j = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (j > i) {
          if (j < len) {
            const _bind$2 = _M0FP211dsju_2dsudo10moonpromql21parse__duration__unit(chars, j);
            if (_bind$2 === undefined) {
            } else {
              let total_ms = 0n;
              let k = i;
              while (true) {
                let _tmp$3;
                if (k < len) {
                  const _bind$3 = k;
                  if (_bind$3 < 0 || _bind$3 >= chars.len) {
                    $panic();
                  }
                  const _p = chars.buf[_bind$3];
                  _tmp$3 = _p >= 48 && _p <= 57;
                } else {
                  _tmp$3 = false;
                }
                if (_tmp$3) {
                  let v = 0n;
                  while (true) {
                    let _tmp$4;
                    if (k < len) {
                      const _bind$3 = k;
                      if (_bind$3 < 0 || _bind$3 >= chars.len) {
                        $panic();
                      }
                      const _p = chars.buf[_bind$3];
                      _tmp$4 = _p >= 48 && _p <= 57;
                    } else {
                      _tmp$4 = false;
                    }
                    if (_tmp$4) {
                      const _tmp$5 = BigInt.asUintN(64, v * 10n);
                      const _bind$3 = k;
                      if (_bind$3 < 0 || _bind$3 >= chars.len) {
                        $panic();
                      }
                      v = BigInt.asUintN(64, _tmp$5 + BigInt.asUintN(64, BigInt(chars.buf[_bind$3] - 48 | 0)));
                      k = k + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  const _bind$3 = _M0FP211dsju_2dsudo10moonpromql21parse__duration__unit(chars, k);
                  if (_bind$3 === undefined) {
                    return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql5TokenERP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(k, "invalid compound duration"));
                  } else {
                    const _Some = _bind$3;
                    const _x = _Some;
                    const _mult = _x._0;
                    const _step = _x._1;
                    total_ms = BigInt.asUintN(64, total_ms + BigInt.asUintN(64, v * _mult));
                    k = k + _step | 0;
                  }
                  continue;
                } else {
                  break;
                }
              }
              let _tmp$3;
              if (k < len) {
                let _tmp$4;
                const _bind$3 = k;
                if (_bind$3 < 0 || _bind$3 >= chars.len) {
                  $panic();
                }
                if (_M0FP211dsju_2dsudo10moonpromql19is__ident__continue(chars.buf[_bind$3])) {
                  const _bind$4 = k;
                  if (_bind$4 < 0 || _bind$4 >= chars.len) {
                    $panic();
                  }
                  _tmp$4 = chars.buf[_bind$4] !== 58;
                } else {
                  _tmp$4 = false;
                }
                _tmp$3 = _tmp$4;
              } else {
                _tmp$3 = false;
              }
              if (_tmp$3) {
                return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql5TokenERP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(k, "unexpected character after duration"));
              }
              _M0MPC15array5Array4pushGlE(tokens, new _M0TP211dsju_2dsudo10moonpromql5Token(new _M0DTP211dsju_2dsudo10moonpromql9TokenKind8Duration(total_ms), start));
              i = k;
              continue;
            }
          }
        }
        while (true) {
          let _tmp$3;
          if (i < len) {
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            const _p = chars.buf[_bind$2];
            _tmp$3 = _p >= 48 && _p <= 57;
          } else {
            _tmp$3 = false;
          }
          if (_tmp$3) {
            i = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        let _tmp$3;
        if (i < len) {
          const _bind$2 = i;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp$3 = chars.buf[_bind$2] === 46;
        } else {
          _tmp$3 = false;
        }
        if (_tmp$3) {
          i = i + 1 | 0;
          while (true) {
            let _tmp$4;
            if (i < len) {
              const _bind$2 = i;
              if (_bind$2 < 0 || _bind$2 >= chars.len) {
                $panic();
              }
              const _p = chars.buf[_bind$2];
              _tmp$4 = _p >= 48 && _p <= 57;
            } else {
              _tmp$4 = false;
            }
            if (_tmp$4) {
              i = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
        let _tmp$4;
        if (i < len) {
          let _tmp$5;
          const _bind$2 = i;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind$2] === 101) {
            _tmp$5 = true;
          } else {
            const _bind$3 = i;
            if (_bind$3 < 0 || _bind$3 >= chars.len) {
              $panic();
            }
            _tmp$5 = chars.buf[_bind$3] === 69;
          }
          _tmp$4 = _tmp$5;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          i = i + 1 | 0;
          let _tmp$5;
          if (i < len) {
            let _tmp$6;
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$2] === 43) {
              _tmp$6 = true;
            } else {
              const _bind$3 = i;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              _tmp$6 = chars.buf[_bind$3] === 45;
            }
            _tmp$5 = _tmp$6;
          } else {
            _tmp$5 = false;
          }
          if (_tmp$5) {
            i = i + 1 | 0;
          }
          while (true) {
            let _tmp$6;
            if (i < len) {
              const _bind$2 = i;
              if (_bind$2 < 0 || _bind$2 >= chars.len) {
                $panic();
              }
              const _p = chars.buf[_bind$2];
              _tmp$6 = _p >= 48 && _p <= 57;
            } else {
              _tmp$6 = false;
            }
            if (_tmp$6) {
              i = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
        const _bind$2 = i;
        const _bind$3 = chars.len;
        const _bind$4 = start < 0 ? 0 : start > _bind$3 ? _bind$3 : start;
        const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$3 ? _bind$3 : _bind$2;
        const lex = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$4, _bind$5 > _bind$4 ? _bind$5 : _bind$4));
        const _bind$6 = _M0FP211dsju_2dsudo10moonpromql17parse__float__str(lex, start);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        _M0MPC15array5Array4pushGlE(tokens, new _M0TP211dsju_2dsudo10moonpromql5Token(new _M0DTP211dsju_2dsudo10moonpromql9TokenKind6Number(_tmp$5), start));
        continue;
      }
      let _tmp$2;
      if (_M0FP211dsju_2dsudo10moonpromql16is__ident__start(ch)) {
        let _tmp$3;
        if (ch === 58) {
          let _tmp$4;
          if ((i + 1 | 0) < len) {
            let _tmp$5;
            let _tmp$6;
            const _bind$2 = i + 1 | 0;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$2] >= 97) {
              const _bind$3 = i + 1 | 0;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              _tmp$6 = chars.buf[_bind$3] <= 122;
            } else {
              _tmp$6 = false;
            }
            if (_tmp$6) {
              _tmp$5 = true;
            } else {
              let _tmp$7;
              let _tmp$8;
              const _bind$3 = i + 1 | 0;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              if (chars.buf[_bind$3] >= 65) {
                const _bind$4 = i + 1 | 0;
                if (_bind$4 < 0 || _bind$4 >= chars.len) {
                  $panic();
                }
                _tmp$8 = chars.buf[_bind$4] <= 90;
              } else {
                _tmp$8 = false;
              }
              if (_tmp$8) {
                _tmp$7 = true;
              } else {
                const _bind$4 = i + 1 | 0;
                if (_bind$4 < 0 || _bind$4 >= chars.len) {
                  $panic();
                }
                _tmp$7 = chars.buf[_bind$4] === 95;
              }
              _tmp$5 = _tmp$7;
            }
            _tmp$4 = _tmp$5;
          } else {
            _tmp$4 = false;
          }
          _tmp$3 = !_tmp$4;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = !_tmp$3;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        i = i + 1 | 0;
        while (true) {
          let _tmp$3;
          if (i < len) {
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            _tmp$3 = _M0FP211dsju_2dsudo10moonpromql19is__ident__continue(chars.buf[_bind$2]);
          } else {
            _tmp$3 = false;
          }
          if (_tmp$3) {
            i = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$2 = i;
        const _bind$3 = chars.len;
        const _bind$4 = start < 0 ? 0 : start > _bind$3 ? _bind$3 : start;
        const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$3 ? _bind$3 : _bind$2;
        const lex = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$4, _bind$5 > _bind$4 ? _bind$5 : _bind$4));
        const lower = _M0FP211dsju_2dsudo10moonpromql16to__lower__ascii(lex);
        if (lower === "inf") {
          _M0MPC15array5Array4pushGlE(tokens, new _M0TP211dsju_2dsudo10moonpromql5Token(new _M0DTP211dsju_2dsudo10moonpromql9TokenKind6Number(1 / 0), start));
        } else {
          if (lower === "nan") {
            _M0MPC15array5Array4pushGlE(tokens, new _M0TP211dsju_2dsudo10moonpromql5Token(new _M0DTP211dsju_2dsudo10moonpromql9TokenKind6Number(0 / 0), start));
          } else {
            _M0MPC15array5Array4pushGlE(tokens, new _M0TP211dsju_2dsudo10moonpromql5Token(new _M0DTP211dsju_2dsudo10moonpromql9TokenKind5Ident(lex), start));
          }
        }
        continue;
      }
      if ((i + 1 | 0) < len) {
        const _bind$2 = i + 1 | 0;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        const next = chars.buf[_bind$2];
        if (ch === 61 && next === 61) {
          _M0MPC15array5Array4pushGlE(tokens, new _M0TP211dsju_2dsudo10moonpromql5Token(_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Eql__, start));
          i = i + 2 | 0;
          continue;
        }
        if (ch === 33 && next === 61) {
          _M0MPC15array5Array4pushGlE(tokens, new _M0TP211dsju_2dsudo10moonpromql5Token(_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Neq__, start));
          i = i + 2 | 0;
          continue;
        }
        if (ch === 61 && next === 126) {
          _M0MPC15array5Array4pushGlE(tokens, new _M0TP211dsju_2dsudo10moonpromql5Token(_M0DTP211dsju_2dsudo10moonpromql9TokenKind8EqlRegex__, start));
          i = i + 2 | 0;
          continue;
        }
        if (ch === 33 && next === 126) {
          _M0MPC15array5Array4pushGlE(tokens, new _M0TP211dsju_2dsudo10moonpromql5Token(_M0DTP211dsju_2dsudo10moonpromql9TokenKind8NeqRegex__, start));
          i = i + 2 | 0;
          continue;
        }
        if (ch === 60 && next === 61) {
          _M0MPC15array5Array4pushGlE(tokens, new _M0TP211dsju_2dsudo10moonpromql5Token(_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Lte__, start));
          i = i + 2 | 0;
          continue;
        }
        if (ch === 62 && next === 61) {
          _M0MPC15array5Array4pushGlE(tokens, new _M0TP211dsju_2dsudo10moonpromql5Token(_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Gte__, start));
          i = i + 2 | 0;
          continue;
        }
      }
      let kind;
      switch (ch) {
        case 40: {
          kind = _M0DTP211dsju_2dsudo10moonpromql9TokenKind6LParen__;
          break;
        }
        case 41: {
          kind = _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RParen__;
          break;
        }
        case 123: {
          kind = _M0DTP211dsju_2dsudo10moonpromql9TokenKind6LBrace__;
          break;
        }
        case 125: {
          kind = _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RBrace__;
          break;
        }
        case 91: {
          kind = _M0DTP211dsju_2dsudo10moonpromql9TokenKind8LBracket__;
          break;
        }
        case 93: {
          kind = _M0DTP211dsju_2dsudo10moonpromql9TokenKind8RBracket__;
          break;
        }
        case 44: {
          kind = _M0DTP211dsju_2dsudo10moonpromql9TokenKind5Comma__;
          break;
        }
        case 58: {
          kind = _M0DTP211dsju_2dsudo10moonpromql9TokenKind5Colon__;
          break;
        }
        case 64: {
          kind = _M0DTP211dsju_2dsudo10moonpromql9TokenKind2At__;
          break;
        }
        case 43: {
          kind = _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Add__;
          break;
        }
        case 45: {
          kind = _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Sub__;
          break;
        }
        case 42: {
          kind = _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Mul__;
          break;
        }
        case 47: {
          kind = _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Div__;
          break;
        }
        case 37: {
          kind = _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Mod__;
          break;
        }
        case 94: {
          kind = _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Pow__;
          break;
        }
        case 61: {
          kind = _M0DTP211dsju_2dsudo10moonpromql9TokenKind6Assign__;
          break;
        }
        case 60: {
          kind = _M0DTP211dsju_2dsudo10moonpromql9TokenKind2Lt__;
          break;
        }
        case 62: {
          kind = _M0DTP211dsju_2dsudo10moonpromql9TokenKind2Gt__;
          break;
        }
        default: {
          return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql5TokenERP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(start, `unexpected character: ${_M0IPC14char4CharPB4Show10to__string(ch)}`));
        }
      }
      _M0MPC15array5Array4pushGlE(tokens, new _M0TP211dsju_2dsudo10moonpromql5Token(kind, start));
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGlE(tokens, new _M0TP211dsju_2dsudo10moonpromql5Token(_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Eof__, len));
  return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql5TokenERP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(tokens);
}
function _M0MP211dsju_2dsudo10moonpromql6Parser4peek(self) {
  if (self.pos < self.tokens.len) {
    const _bind = self.tokens;
    const _bind$2 = self.pos;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    return _bind.buf[_bind$2];
  } else {
    return new _M0TP211dsju_2dsudo10moonpromql5Token(_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Eof__, 0);
  }
}
function _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self) {
  const tok = _M0MP211dsju_2dsudo10moonpromql6Parser4peek(self);
  if (self.pos < self.tokens.len) {
    self.pos = self.pos + 1 | 0;
  }
  return tok;
}
function _M0MP211dsju_2dsudo10moonpromql6Parser6expect(self, expected, msg) {
  const tok = _M0MP211dsju_2dsudo10moonpromql6Parser4peek(self);
  if (_M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(tok.kind, expected)) {
    _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
    return new _M0DTPC16result6ResultGuRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(undefined);
  } else {
    return new _M0DTPC16result6ResultGuRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(tok.pos, msg));
  }
}
function _M0MP211dsju_2dsudo10moonpromql6Parser18peek__ident__lower(self) {
  const _bind = _M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind;
  if (_bind.$tag === 0) {
    const _Ident = _bind;
    const _s = _Ident._0;
    return _M0FP211dsju_2dsudo10moonpromql16to__lower__ascii(_s);
  } else {
    return undefined;
  }
}
function _M0MP211dsju_2dsudo10moonpromql6Parser16parse__modifiers(self) {
  let offset_ms = 0n;
  let at_ms = undefined;
  while (true) {
    if (_M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind2At__)) {
      _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
      let sign;
      if (_M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Sub__)) {
        _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
        sign = -1;
      } else {
        if (_M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Add__)) {
          _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
          sign = 1;
        } else {
          sign = 1;
        }
      }
      _L: {
        _L$2: {
          const _bind = _M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind;
          switch (_bind.$tag) {
            case 1: {
              const _Number = _bind;
              const _n = _Number._0;
              _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
              at_ms = $i64_trunc_f64(sign * _n * 1000);
              break;
            }
            case 0: {
              const _Ident = _bind;
              const _s = _Ident._0;
              if (_M0FP211dsju_2dsudo10moonpromql16to__lower__ascii(_s) === "start") {
                _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
                const _bind$2 = _M0MP211dsju_2dsudo10moonpromql6Parser6expect(self, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6LParen__, "expected '(' after @ start");
                if (_bind$2.$tag === 1) {
                  const _ok = _bind$2;
                  _ok._0;
                } else {
                  return _bind$2;
                }
                const _bind$3 = _M0MP211dsju_2dsudo10moonpromql6Parser6expect(self, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RParen__, "expected ')' after @ start");
                if (_bind$3.$tag === 1) {
                  const _ok = _bind$3;
                  _ok._0;
                } else {
                  return _bind$3;
                }
                at_ms = _M0FP211dsju_2dsudo10moonpromql19at__start__sentinel;
              } else {
                if (_M0FP211dsju_2dsudo10moonpromql16to__lower__ascii(_s) === "end") {
                  _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
                  const _bind$2 = _M0MP211dsju_2dsudo10moonpromql6Parser6expect(self, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6LParen__, "expected '(' after @ end");
                  if (_bind$2.$tag === 1) {
                    const _ok = _bind$2;
                    _ok._0;
                  } else {
                    return _bind$2;
                  }
                  const _bind$3 = _M0MP211dsju_2dsudo10moonpromql6Parser6expect(self, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RParen__, "expected ')' after @ end");
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    _ok._0;
                  } else {
                    return _bind$3;
                  }
                  at_ms = _M0FP211dsju_2dsudo10moonpromql17at__end__sentinel;
                } else {
                  break _L$2;
                }
              }
              break;
            }
            default: {
              break _L$2;
            }
          }
          break _L;
        }
        return new _M0DTPC16result6ResultGUlOlERP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).pos, "expected timestamp after '@'"));
      }
    } else {
      if (_M0IPC16option6OptionPB2Eq5equalGsE(_M0MP211dsju_2dsudo10moonpromql6Parser18peek__ident__lower(self), _M0MP211dsju_2dsudo10moonpromql6Parser16parse__modifiersN6constrS4120)) {
        _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
        let neg;
        if (_M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Sub__)) {
          _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
          neg = true;
        } else {
          neg = false;
        }
        const _bind = _M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind;
        if (_bind.$tag === 2) {
          const _Duration = _bind;
          const _d = _Duration._0;
          _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
          offset_ms = neg ? BigInt.asUintN(64, -_d) : _d;
        } else {
          return new _M0DTPC16result6ResultGUlOlERP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).pos, "expected duration after 'offset'"));
        }
      } else {
        break;
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGUlOlERP211dsju_2dsudo10moonpromql10ParseErrorE2Ok({ _0: offset_ms, _1: at_ms });
}
function _M0FP211dsju_2dsudo10moonpromql17agg__takes__param(op) {
  switch (op) {
    case 7: {
      return true;
    }
    case 8: {
      return true;
    }
    case 9: {
      return true;
    }
    case 10: {
      return true;
    }
    default: {
      return false;
    }
  }
}
function _M0FP211dsju_2dsudo10moonpromql14parse__agg__op(lower) {
  switch (lower) {
    case "sum": {
      return _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4137;
    }
    case "min": {
      return _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4138;
    }
    case "max": {
      return _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4139;
    }
    case "avg": {
      return _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4140;
    }
    case "count": {
      return _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4141;
    }
    case "stddev": {
      return _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4142;
    }
    case "stdvar": {
      return _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4143;
    }
    case "topk": {
      return _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4144;
    }
    case "bottomk": {
      return _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4145;
    }
    case "quantile": {
      return _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4146;
    }
    case "count_values": {
      return _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4147;
    }
    case "group": {
      return _M0FP211dsju_2dsudo10moonpromql14parse__agg__opN6constrS4148;
    }
    default: {
      return undefined;
    }
  }
}
function _M0MP211dsju_2dsudo10moonpromql6Parser18parse__label__list(self) {
  const _bind = _M0MP211dsju_2dsudo10moonpromql6Parser6expect(self, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6LParen__, "expected '(' for label list");
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  const labels = new _M0TPB5ArrayGsE([], 0);
  if (_M0IP016_24default__implPB2Eq10not__equalGRP211dsju_2dsudo10moonpromql9TokenKindE(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RParen__)) {
    while (true) {
      const _bind$2 = _M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind;
      if (_bind$2.$tag === 0) {
        const _Ident = _bind$2;
        const _s = _Ident._0;
        _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
        _M0MPC15array5Array4pushGlE(labels, _s);
      } else {
        return new _M0DTPC16result6ResultGRPB5ArrayGsERP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).pos, "expected label name"));
      }
      if (_M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind5Comma__)) {
        _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
        if (_M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RParen__)) {
          break;
        }
      } else {
        break;
      }
      continue;
    }
  }
  const _bind$2 = _M0MP211dsju_2dsudo10moonpromql6Parser6expect(self, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RParen__, "expected ')' after label list");
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGsERP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(labels);
}
function _M0MP211dsju_2dsudo10moonpromql6Parser15parse__grouping(self) {
  _L: {
    const _bind = _M0MP211dsju_2dsudo10moonpromql6Parser18peek__ident__lower(self);
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _x = _Some;
      switch (_x) {
        case "by": {
          _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
          const _bind$2 = _M0MP211dsju_2dsudo10moonpromql6Parser18parse__label__list(self);
          let _tmp;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp = _ok._0;
          } else {
            return _bind$2;
          }
          return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql8GroupingRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql8Grouping2By(_tmp));
        }
        case "without": {
          _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
          const _bind$3 = _M0MP211dsju_2dsudo10moonpromql6Parser18parse__label__list(self);
          let _tmp$2;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$2 = _ok._0;
          } else {
            return _bind$3;
          }
          return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql8GroupingRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql8Grouping7Without(_tmp$2));
        }
        default: {
          break _L;
        }
      }
    }
  }
  return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql8GroupingRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(_M0DTP211dsju_2dsudo10moonpromql8Grouping7NoGroup__);
}
function _M0MP211dsju_2dsudo10moonpromql6Parser15parse__matchers(self) {
  const _bind = _M0MP211dsju_2dsudo10moonpromql6Parser6expect(self, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6LBrace__, "expected '{'");
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  const matchers = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12LabelMatcherE([], 0);
  if (_M0IP016_24default__implPB2Eq10not__equalGRP211dsju_2dsudo10moonpromql9TokenKindE(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RBrace__)) {
    while (true) {
      const _bind$2 = _M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind;
      let name;
      if (_bind$2.$tag === 0) {
        const _Ident = _bind$2;
        const _s = _Ident._0;
        _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
        name = _s;
      } else {
        return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12LabelMatcherERP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).pos, "expected label name in matcher"));
      }
      const _bind$3 = _M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind;
      let op;
      switch (_bind$3.$tag) {
        case 19: {
          _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
          op = 0;
          break;
        }
        case 21: {
          _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
          op = 1;
          break;
        }
        case 26: {
          _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
          op = 2;
          break;
        }
        case 27: {
          _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
          op = 3;
          break;
        }
        default: {
          return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12LabelMatcherERP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).pos, "expected matcher operator (=, !=, =~, !~)"));
        }
      }
      const _bind$4 = _M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind;
      let value;
      if (_bind$4.$tag === 3) {
        const _Str = _bind$4;
        const _s = _Str._0;
        _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
        value = _s;
      } else {
        return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12LabelMatcherERP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).pos, "expected string value in matcher"));
      }
      _M0MPC15array5Array4pushGlE(matchers, new _M0TP211dsju_2dsudo10moonpromql12LabelMatcher(name, op, value));
      if (_M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind5Comma__)) {
        _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
        if (_M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RBrace__)) {
          break;
        }
      } else {
        break;
      }
      continue;
    }
  }
  const _bind$2 = _M0MP211dsju_2dsudo10moonpromql6Parser6expect(self, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RBrace__, "expected '}' to close label matchers");
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql12LabelMatcherERP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(matchers);
}
function _M0MP211dsju_2dsudo10moonpromql6Parser8peek__at(self, delta) {
  const idx = self.pos + delta | 0;
  if (idx < self.tokens.len) {
    const _bind = self.tokens;
    if (idx < 0 || idx >= _bind.len) {
      $panic();
    }
    return _bind.buf[idx];
  } else {
    return new _M0TP211dsju_2dsudo10moonpromql5Token(_M0DTP211dsju_2dsudo10moonpromql9TokenKind3Eof__, 0);
  }
}
function _M0MP211dsju_2dsudo10moonpromql5BinOp7is__set(self) {
  switch (self) {
    case 12: {
      return true;
    }
    case 13: {
      return true;
    }
    case 14: {
      return true;
    }
    default: {
      return false;
    }
  }
}
function _M0MP211dsju_2dsudo10moonpromql6Parser23parse__vector__matching(self, op) {
  let return_bool = false;
  let on = false;
  let matching_labels = new _M0TPB5ArrayGsE([], 0);
  let card = _M0MP211dsju_2dsudo10moonpromql5BinOp7is__set(op) ? 3 : 0;
  let include_labels = new _M0TPB5ArrayGsE([], 0);
  if (_M0MP211dsju_2dsudo10moonpromql5BinOp14is__comparison(op) && _M0IPC16option6OptionPB2Eq5equalGsE(_M0MP211dsju_2dsudo10moonpromql6Parser18peek__ident__lower(self), _M0MP211dsju_2dsudo10moonpromql6Parser23parse__vector__matchingN6constrS4179)) {
    _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
    return_bool = true;
  }
  const _bind = _M0MP211dsju_2dsudo10moonpromql6Parser18peek__ident__lower(self);
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _x = _Some;
    switch (_x) {
      case "on": {
        _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
        on = true;
        const _bind$2 = _M0MP211dsju_2dsudo10moonpromql6Parser18parse__label__list(self);
        let _tmp;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _tmp = _ok._0;
        } else {
          return _bind$2;
        }
        matching_labels = _tmp;
        break;
      }
      case "ignoring": {
        _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
        on = false;
        const _bind$3 = _M0MP211dsju_2dsudo10moonpromql6Parser18parse__label__list(self);
        let _tmp$2;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$2 = _ok._0;
        } else {
          return _bind$3;
        }
        matching_labels = _tmp$2;
        break;
      }
    }
  }
  const _bind$2 = _M0MP211dsju_2dsudo10moonpromql6Parser18peek__ident__lower(self);
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _x = _Some;
    switch (_x) {
      case "group_left": {
        _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
        card = 1;
        if (_M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6LParen__)) {
          const _bind$3 = _M0MP211dsju_2dsudo10moonpromql6Parser18parse__label__list(self);
          let _tmp;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp = _ok._0;
          } else {
            return _bind$3;
          }
          include_labels = _tmp;
        }
        break;
      }
      case "group_right": {
        _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
        card = 2;
        if (_M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6LParen__)) {
          const _bind$3 = _M0MP211dsju_2dsudo10moonpromql6Parser18parse__label__list(self);
          let _tmp;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp = _ok._0;
          } else {
            return _bind$3;
          }
          include_labels = _tmp;
        }
        break;
      }
    }
  }
  return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql14VectorMatchingRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(new _M0TP211dsju_2dsudo10moonpromql14VectorMatching(card, on, matching_labels, include_labels, return_bool));
}
function _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binop(self) {
  const _bind = _M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind;
  switch (_bind.$tag) {
    case 18: {
      return _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4194;
    }
    case 15: {
      return _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4196;
    }
    case 16: {
      return _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4198;
    }
    case 17: {
      return _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4200;
    }
    case 13: {
      return _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4202;
    }
    case 14: {
      return _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4204;
    }
    case 20: {
      return _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4206;
    }
    case 21: {
      return _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4208;
    }
    case 24: {
      return _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4210;
    }
    case 22: {
      return _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4212;
    }
    case 25: {
      return _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4214;
    }
    case 23: {
      return _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4216;
    }
    case 0: {
      const _Ident = _bind;
      const _s = _Ident._0;
      const _bind$2 = _M0FP211dsju_2dsudo10moonpromql16to__lower__ascii(_s);
      switch (_bind$2) {
        case "and": {
          return _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4218;
        }
        case "unless": {
          return _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4220;
        }
        case "or": {
          return _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binopN6constrS4222;
        }
        default: {
          return undefined;
        }
      }
    }
    default: {
      return undefined;
    }
  }
}
function _M0MP211dsju_2dsudo10moonpromql6Parser11parse__expr(self, min_prec) {
  const _bind = _M0MP211dsju_2dsudo10moonpromql6Parser12parse__unary(self);
  let lhs;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    lhs = _ok._0;
  } else {
    return _bind;
  }
  while (true) {
    _L: {
      _L$2: {
        const _bind$2 = _M0MP211dsju_2dsudo10moonpromql6Parser11peek__binop(self);
        if (_bind$2 === undefined) {
          break _L$2;
        } else {
          const _Some = _bind$2;
          const _x = _Some;
          const _op = _x._0;
          const _prec = _x._1;
          const _right_assoc = _x._2;
          if (_prec >= min_prec) {
            _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
            const _bind$3 = _M0MP211dsju_2dsudo10moonpromql6Parser23parse__vector__matching(self, _op);
            let matching;
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              matching = _ok._0;
            } else {
              return _bind$3;
            }
            const next_min = _right_assoc ? _prec : _prec + 1 | 0;
            const _bind$4 = _M0MP211dsju_2dsudo10moonpromql6Parser11parse__expr(self, next_min);
            let rhs;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              rhs = _ok._0;
            } else {
              return _bind$4;
            }
            lhs = new _M0DTP211dsju_2dsudo10moonpromql4Expr10BinaryExpr(_op, lhs, rhs, matching);
          } else {
            break _L$2;
          }
        }
        break _L;
      }
      break;
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(lhs);
}
function _M0MP211dsju_2dsudo10moonpromql6Parser12parse__unary(self) {
  const _bind = _M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind;
  switch (_bind.$tag) {
    case 13: {
      _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
      const _bind$2 = _M0MP211dsju_2dsudo10moonpromql6Parser12parse__unary(self);
      let _tmp;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp = _ok._0;
      } else {
        return _bind$2;
      }
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql4Expr9UnaryExpr(0, _tmp));
    }
    case 14: {
      _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
      const _bind$3 = _M0MP211dsju_2dsudo10moonpromql6Parser12parse__unary(self);
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql4Expr9UnaryExpr(1, _tmp$2));
    }
    default: {
      return _M0MP211dsju_2dsudo10moonpromql6Parser14parse__postfix(self);
    }
  }
}
function _M0MP211dsju_2dsudo10moonpromql6Parser14parse__postfix(self) {
  const _bind = _M0MP211dsju_2dsudo10moonpromql6Parser14parse__primary(self);
  let expr;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    expr = _ok._0;
  } else {
    return _bind;
  }
  _L: while (true) {
    if (_M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind8LBracket__)) {
      _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
      const _bind$2 = _M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind;
      let range_ms;
      if (_bind$2.$tag === 2) {
        const _Duration = _bind$2;
        const _d = _Duration._0;
        _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
        range_ms = _d;
      } else {
        return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).pos, "expected range duration inside '[...]'"));
      }
      if (_M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind5Colon__)) {
        _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
        const _bind$3 = _M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind;
        let step_ms;
        if (_bind$3.$tag === 2) {
          const _Duration = _bind$3;
          const _s = _Duration._0;
          _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
          step_ms = _s;
        } else {
          step_ms = 0n;
        }
        const _bind$4 = _M0MP211dsju_2dsudo10moonpromql6Parser6expect(self, _M0DTP211dsju_2dsudo10moonpromql9TokenKind8RBracket__, "expected ']' to close subquery");
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0MP211dsju_2dsudo10moonpromql6Parser16parse__modifiers(self);
        let _bind$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _bind$6 = _ok._0;
        } else {
          return _bind$5;
        }
        const _offset_ms = _bind$6._0;
        const _at_ms = _bind$6._1;
        expr = new _M0DTP211dsju_2dsudo10moonpromql4Expr12SubqueryExpr(expr, range_ms, step_ms, _offset_ms, _at_ms);
      } else {
        const _bind$3 = _M0MP211dsju_2dsudo10moonpromql6Parser6expect(self, _M0DTP211dsju_2dsudo10moonpromql9TokenKind8RBracket__, "expected ']' to close range selector");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0MP211dsju_2dsudo10moonpromql6Parser16parse__modifiers(self);
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _offset_ms = _bind$5._0;
        const _at_ms = _bind$5._1;
        const _bind$6 = expr;
        if (_bind$6.$tag === 2) {
          const _VectorSelector = _bind$6;
          const _metric = _VectorSelector._0;
          const _matchers = _VectorSelector._1;
          const _orig_off = _VectorSelector._2;
          const _orig_at = _VectorSelector._3;
          const final_off = BigInt.asUintN(64, _offset_ms) !== BigInt.asUintN(64, 0n) ? _offset_ms : _orig_off;
          const final_at = _at_ms === undefined ? _orig_at : _at_ms;
          expr = new _M0DTP211dsju_2dsudo10moonpromql4Expr14MatrixSelector(_metric, _matchers, range_ms, final_off, final_at);
        } else {
          return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).pos, "range selector '[duration]' can only follow a vector selector"));
        }
      }
    } else {
      if (_M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind2At__) || _M0IPC16option6OptionPB2Eq5equalGsE(_M0MP211dsju_2dsudo10moonpromql6Parser18peek__ident__lower(self), _M0MP211dsju_2dsudo10moonpromql6Parser14parse__postfixN6constrS4244)) {
        const _bind$2 = _M0MP211dsju_2dsudo10moonpromql6Parser16parse__modifiers(self);
        let _bind$3;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _bind$3 = _ok._0;
        } else {
          return _bind$2;
        }
        const _offset_ms = _bind$3._0;
        const _at_ms = _bind$3._1;
        const _bind$4 = expr;
        switch (_bind$4.$tag) {
          case 2: {
            const _VectorSelector = _bind$4;
            const _metric = _VectorSelector._0;
            const _matchers = _VectorSelector._1;
            const _orig_off = _VectorSelector._2;
            const _orig_at = _VectorSelector._3;
            const final_off = BigInt.asUintN(64, _offset_ms) !== BigInt.asUintN(64, 0n) ? _offset_ms : _orig_off;
            const final_at = _at_ms === undefined ? _orig_at : _at_ms;
            expr = new _M0DTP211dsju_2dsudo10moonpromql4Expr14VectorSelector(_metric, _matchers, final_off, final_at);
            break;
          }
          case 3: {
            const _MatrixSelector = _bind$4;
            const _metric$2 = _MatrixSelector._0;
            const _matchers$2 = _MatrixSelector._1;
            const _r = _MatrixSelector._2;
            const _orig_off$2 = _MatrixSelector._3;
            const _orig_at$2 = _MatrixSelector._4;
            const final_off$2 = BigInt.asUintN(64, _offset_ms) !== BigInt.asUintN(64, 0n) ? _offset_ms : _orig_off$2;
            const final_at$2 = _at_ms === undefined ? _orig_at$2 : _at_ms;
            expr = new _M0DTP211dsju_2dsudo10moonpromql4Expr14MatrixSelector(_metric$2, _matchers$2, _r, final_off$2, final_at$2);
            break;
          }
          case 4: {
            const _SubqueryExpr = _bind$4;
            const _inner = _SubqueryExpr._0;
            const _r$2 = _SubqueryExpr._1;
            const _s = _SubqueryExpr._2;
            const _orig_off$3 = _SubqueryExpr._3;
            const _orig_at$3 = _SubqueryExpr._4;
            const final_off$3 = BigInt.asUintN(64, _offset_ms) !== BigInt.asUintN(64, 0n) ? _offset_ms : _orig_off$3;
            const final_at$3 = _at_ms === undefined ? _orig_at$3 : _at_ms;
            expr = new _M0DTP211dsju_2dsudo10moonpromql4Expr12SubqueryExpr(_inner, _r$2, _s, final_off$3, final_at$3);
            break;
          }
          default: {
            break _L;
          }
        }
      } else {
        break;
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(expr);
}
function _M0MP211dsju_2dsudo10moonpromql6Parser14parse__primary(self) {
  const tok = _M0MP211dsju_2dsudo10moonpromql6Parser4peek(self);
  const _bind = tok.kind;
  switch (_bind.$tag) {
    case 1: {
      const _Number = _bind;
      const _v = _Number._0;
      _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql4Expr13NumberLiteral(_v));
    }
    case 3: {
      const _Str = _bind;
      const _s = _Str._0;
      _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql4Expr13StringLiteral(_s));
    }
    case 4: {
      _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
      const _bind$2 = _M0MP211dsju_2dsudo10moonpromql6Parser11parse__expr(self, 1);
      let inner;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        inner = _ok._0;
      } else {
        return _bind$2;
      }
      const _bind$3 = _M0MP211dsju_2dsudo10moonpromql6Parser6expect(self, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RParen__, "expected ')'");
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql4Expr9ParenExpr(inner));
    }
    case 6: {
      const _bind$4 = _M0MP211dsju_2dsudo10moonpromql6Parser15parse__matchers(self);
      let matchers;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        matchers = _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql4Expr14VectorSelector("", matchers, 0n, undefined));
    }
    case 0: {
      const _Ident = _bind;
      const _name = _Ident._0;
      const lower = _M0FP211dsju_2dsudo10moonpromql16to__lower__ascii(_name);
      const _bind$5 = _M0FP211dsju_2dsudo10moonpromql14parse__agg__op(lower);
      if (_bind$5 === undefined) {
      } else {
        const _Some = _bind$5;
        const _agg_op = _Some;
        const next_kind = _M0MP211dsju_2dsudo10moonpromql6Parser8peek__at(self, 1).kind;
        let is_agg;
        switch (next_kind.$tag) {
          case 4: {
            is_agg = true;
            break;
          }
          case 0: {
            const _Ident$2 = next_kind;
            const _s$2 = _Ident$2._0;
            const l2 = _M0FP211dsju_2dsudo10moonpromql16to__lower__ascii(_s$2);
            is_agg = l2 === "by" || l2 === "without";
            break;
          }
          default: {
            is_agg = false;
          }
        }
        if (is_agg) {
          _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
          const _bind$6 = _M0MP211dsju_2dsudo10moonpromql6Parser15parse__grouping(self);
          let pre_group;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            pre_group = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0MP211dsju_2dsudo10moonpromql6Parser6expect(self, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6LParen__, "expected '(' after aggregation operator");
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
          let param = undefined;
          let inner$2;
          if (_M0FP211dsju_2dsudo10moonpromql17agg__takes__param(_agg_op)) {
            const _bind$8 = _M0MP211dsju_2dsudo10moonpromql6Parser11parse__expr(self, 1);
            let p;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              p = _ok._0;
            } else {
              return _bind$8;
            }
            const _bind$9 = _M0MP211dsju_2dsudo10moonpromql6Parser6expect(self, _M0DTP211dsju_2dsudo10moonpromql9TokenKind5Comma__, "expected ',' after aggregation parameter");
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _ok._0;
            } else {
              return _bind$9;
            }
            param = p;
            const _bind$10 = _M0MP211dsju_2dsudo10moonpromql6Parser11parse__expr(self, 1);
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              inner$2 = _ok._0;
            } else {
              return _bind$10;
            }
          } else {
            const _bind$8 = _M0MP211dsju_2dsudo10moonpromql6Parser11parse__expr(self, 1);
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              inner$2 = _ok._0;
            } else {
              return _bind$8;
            }
          }
          const _bind$8 = _M0MP211dsju_2dsudo10moonpromql6Parser6expect(self, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RParen__, "expected ')' to close aggregation");
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
          let post_group;
          if (_M0IP211dsju_2dsudo10moonpromql8GroupingPB2Eq5equal(pre_group, _M0DTP211dsju_2dsudo10moonpromql8Grouping7NoGroup__)) {
            const _bind$9 = _M0MP211dsju_2dsudo10moonpromql6Parser15parse__grouping(self);
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              post_group = _ok._0;
            } else {
              return _bind$9;
            }
          } else {
            post_group = pre_group;
          }
          return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql4Expr13AggregateExpr(_agg_op, inner$2, param, post_group));
        }
      }
      if (_M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(_M0MP211dsju_2dsudo10moonpromql6Parser8peek__at(self, 1).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6LParen__)) {
        _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
        _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
        const args = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql4ExprE([], 0);
        if (_M0IP016_24default__implPB2Eq10not__equalGRP211dsju_2dsudo10moonpromql9TokenKindE(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RParen__)) {
          while (true) {
            const _bind$6 = _M0MP211dsju_2dsudo10moonpromql6Parser11parse__expr(self, 1);
            let _tmp;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp = _ok._0;
            } else {
              return _bind$6;
            }
            _M0MPC15array5Array4pushGlE(args, _tmp);
            if (_M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind5Comma__)) {
              _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
            } else {
              break;
            }
            continue;
          }
        }
        const _bind$6 = _M0MP211dsju_2dsudo10moonpromql6Parser6expect(self, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6RParen__, "expected ')' after function arguments");
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql4Expr8CallExpr(lower, args));
      }
      _M0MP211dsju_2dsudo10moonpromql6Parser7advance(self);
      let matchers$2;
      if (_M0IP211dsju_2dsudo10moonpromql9TokenKindPB2Eq5equal(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(self).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind6LBrace__)) {
        const _bind$6 = _M0MP211dsju_2dsudo10moonpromql6Parser15parse__matchers(self);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          matchers$2 = _ok._0;
        } else {
          return _bind$6;
        }
      } else {
        matchers$2 = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12LabelMatcherE([], 0);
      }
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(new _M0DTP211dsju_2dsudo10moonpromql4Expr14VectorSelector(_name, matchers$2, 0n, undefined));
    }
    default: {
      return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(tok.pos, "unexpected token in expression"));
    }
  }
}
function _M0FP211dsju_2dsudo10moonpromql5parse(input) {
  const _bind = _M0FP211dsju_2dsudo10moonpromql8tokenize(input);
  let tokens;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    tokens = _ok._0;
  } else {
    return _bind;
  }
  const parser = new _M0TP211dsju_2dsudo10moonpromql6Parser(tokens, 0);
  const _bind$2 = _M0MP211dsju_2dsudo10moonpromql6Parser11parse__expr(parser, 1);
  let expr;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    expr = _ok._0;
  } else {
    return _bind$2;
  }
  if (_M0IP016_24default__implPB2Eq10not__equalGRP211dsju_2dsudo10moonpromql9TokenKindE(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(parser).kind, _M0DTP211dsju_2dsudo10moonpromql9TokenKind3Eof__)) {
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(_M0MP211dsju_2dsudo10moonpromql6Parser4peek(parser).pos, "unexpected trailing token"));
  }
  return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql4ExprRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(expr);
}
function _M0FP211dsju_2dsudo10moonpromql23render__alert__template(tmpl, sample_labels, sample_val) {
  if (!_M0MPC16string6String8contains(tmpl, _M0FP211dsju_2dsudo10moonpromql23render__alert__templateN6recordS4329)) {
    return tmpl;
  }
  const chars = _M0MPC16string6String9to__array(tmpl);
  const len = chars.len;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = 0;
  while (true) {
    if (i < len) {
      let _tmp;
      if ((i + 1 | 0) < len) {
        let _tmp$2;
        const _bind = i;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind] === 123) {
          const _bind$2 = i + 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp$2 = chars.buf[_bind$2] === 123;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        let close = -1;
        let j = i + 2 | 0;
        while (true) {
          if ((j + 1 | 0) < len) {
            let _tmp$2;
            const _bind = j;
            if (_bind < 0 || _bind >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind] === 125) {
              const _bind$2 = j + 1 | 0;
              if (_bind$2 < 0 || _bind$2 >= chars.len) {
                $panic();
              }
              _tmp$2 = chars.buf[_bind$2] === 125;
            } else {
              _tmp$2 = false;
            }
            if (_tmp$2) {
              close = j;
              break;
            }
            j = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (close > 0) {
          const _bind = i + 2 | 0;
          const _bind$2 = close;
          const _bind$3 = chars.len;
          const _bind$4 = _bind < 0 ? 0 : _bind > _bind$3 ? _bind$3 : _bind;
          const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$3 ? _bind$3 : _bind$2;
          const expr = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$4, _bind$5 > _bind$4 ? _bind$5 : _bind$4)), undefined));
          if (expr === "$value") {
            const _p = String(sample_val);
            buf.val = `${buf.val}${_p}`;
          } else {
            if (_M0MPC16string6String11has__prefix(expr, _M0FP211dsju_2dsudo10moonpromql23render__alert__templateN6recordS4330)) {
              const _bind$6 = _M0MPC16string6String9to__array(expr);
              const _bind$7 = _bind$6.len;
              const _bind$8 = 8 > _bind$7 ? _bind$7 : 8;
              const lbl_name = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(_bind$6.buf, _bind$8, _bind$7));
              const _p = _M0MP211dsju_2dsudo10moonpromql6Labels3get(sample_labels, lbl_name);
              buf.val = `${buf.val}${_p}`;
            } else {
              const _bind$6 = i;
              const _bind$7 = close + 2 | 0;
              const _bind$8 = chars.len;
              const _bind$9 = _bind$6 < 0 ? 0 : _bind$6 > _bind$8 ? _bind$8 : _bind$6;
              const _bind$10 = _bind$7 < 0 ? 0 : _bind$7 > _bind$8 ? _bind$8 : _bind$7;
              const _p = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$9, _bind$10 > _bind$9 ? _bind$10 : _bind$9));
              buf.val = `${buf.val}${_p}`;
            }
          }
          i = close + 2 | 0;
          continue;
        }
      }
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, chars.buf[_bind]);
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP211dsju_2dsudo10moonpromql26eval__alert__rules_2einner(tsdb, rules, start_ms, end_ms, step_ms, lookback_ms, range_mode) {
  if (BigInt.asIntN(64, step_ms) <= BigInt.asIntN(64, 0n)) {
    return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql17AlertStepSnapshotERP211dsju_2dsudo10moonpromql9EvalErrorE3Err(new _M0DTPC15error5Error48dsju_2dsudo_2fmoonpromql_2eEvalError_2eEvalError("step_ms must be positive"));
  }
  const parsed = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql4ExprE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < rules.len) {
      if (i < 0 || i >= rules.len) {
        $panic();
      }
      const _bind = _M0FP211dsju_2dsudo10moonpromql5parse(rules.buf[i].expr_str);
      let _tmp$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp$2 = _ok._0;
      } else {
        return _bind;
      }
      _M0MPC15array5Array4pushGlE(parsed, _tmp$2);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let active_keys = new _M0TPB5ArrayGsE([], 0);
  let active_since = new _M0TPB5ArrayGlE([], 0);
  const timeline = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql17AlertStepSnapshotE([], 0);
  let t = start_ms;
  while (true) {
    if (BigInt.asIntN(64, t) <= BigInt.asIntN(64, end_ms)) {
      const next_keys = new _M0TPB5ArrayGsE([], 0);
      const next_since = new _M0TPB5ArrayGlE([], 0);
      const firing = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql13AlertInstanceE([], 0);
      const pending = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql13AlertInstanceE([], 0);
      let _tmp$2 = 0;
      while (true) {
        const r = _tmp$2;
        if (r < rules.len) {
          if (r < 0 || r >= rules.len) {
            $panic();
          }
          const rule = rules.buf[r];
          if (r < 0 || r >= parsed.len) {
            $panic();
          }
          const _bind = _M0FP211dsju_2dsudo10moonpromql21eval__instant_2einner(tsdb, parsed.buf[r], t, lookback_ms, step_ms, range_mode);
          let val;
          if (_bind.$tag === 1) {
            const _ok = _bind;
            val = _ok._0;
          } else {
            return _bind;
          }
          let samples;
          switch (val.$tag) {
            case 2: {
              const _Vector = val;
              samples = _Vector._0;
              break;
            }
            case 0: {
              const _Scalar = val;
              const _x = _Scalar._0;
              samples = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([new _M0TP211dsju_2dsudo10moonpromql12VectorSample(_M0MP211dsju_2dsudo10moonpromql6Labels5empty(), t, _x)], 1);
              break;
            }
            default: {
              samples = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12VectorSampleE([], 0);
            }
          }
          let _tmp$3 = 0;
          while (true) {
            const i = _tmp$3;
            if (i < samples.len) {
              _L: {
                if (i < 0 || i >= samples.len) {
                  $panic();
                }
                const s = samples.buf[i];
                const base_lbl = _M0MP211dsju_2dsudo10moonpromql6Labels4drop(s.labels, "__name__");
                let lbl = _M0MP211dsju_2dsudo10moonpromql6Labels3set(base_lbl, "alertname", rule.name);
                let _tmp$4 = 0;
                while (true) {
                  const k = _tmp$4;
                  if (k < rule.labels.len) {
                    const _bind$2 = rule.labels;
                    if (k < 0 || k >= _bind$2.len) {
                      $panic();
                    }
                    const rendered_v = _M0FP211dsju_2dsudo10moonpromql23render__alert__template(_bind$2.buf[k]._1, base_lbl, s.value);
                    const _tmp$5 = lbl;
                    const _bind$3 = rule.labels;
                    if (k < 0 || k >= _bind$3.len) {
                      $panic();
                    }
                    lbl = _M0MP211dsju_2dsudo10moonpromql6Labels3set(_tmp$5, _bind$3.buf[k]._0, rendered_v);
                    _tmp$4 = k + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                const ann_pairs = new _M0TPB5ArrayGUssEE([], 0);
                let _tmp$5 = 0;
                while (true) {
                  const k = _tmp$5;
                  if (k < rule.annotations.len) {
                    const _bind$2 = rule.annotations;
                    if (k < 0 || k >= _bind$2.len) {
                      $panic();
                    }
                    const rendered_a = _M0FP211dsju_2dsudo10moonpromql23render__alert__template(_bind$2.buf[k]._1, base_lbl, s.value);
                    const _bind$3 = rule.annotations;
                    if (k < 0 || k >= _bind$3.len) {
                      $panic();
                    }
                    _M0MPC15array5Array4pushGlE(ann_pairs, { _0: _bind$3.buf[k]._0, _1: rendered_a });
                    _tmp$5 = k + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                const ann = _M0MP211dsju_2dsudo10moonpromql6Labels11from__pairs(ann_pairs);
                const key = `${rule.name}|${_M0MP211dsju_2dsudo10moonpromql6Labels9signature(lbl)}`;
                if (_M0MPC15array5Array8containsGsE(next_keys, key)) {
                  break _L;
                }
                let since = t;
                let _tmp$6 = 0;
                while (true) {
                  const j = _tmp$6;
                  if (j < active_keys.len) {
                    const _bind$2 = active_keys;
                    if (j < 0 || j >= _bind$2.len) {
                      $panic();
                    }
                    if (_bind$2.buf[j] === key) {
                      const _bind$3 = active_since;
                      if (j < 0 || j >= _bind$3.len) {
                        $panic();
                      }
                      since = _bind$3.buf[j];
                      break;
                    }
                    _tmp$6 = j + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                _M0MPC15array5Array4pushGlE(next_keys, key);
                _M0MPC15array5Array4pushGlE(next_since, since);
                const state = BigInt.asIntN(64, BigInt.asUintN(64, t - since)) >= BigInt.asIntN(64, rule.for_ms) ? 2 : 1;
                const inst = new _M0TP211dsju_2dsudo10moonpromql13AlertInstance(rule.name, lbl, ann, state, since, s.value);
                switch (state) {
                  case 2: {
                    _M0MPC15array5Array4pushGlE(firing, inst);
                    break;
                  }
                  case 1: {
                    _M0MPC15array5Array4pushGlE(pending, inst);
                    break;
                  }
                }
                break _L;
              }
              _tmp$3 = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$2 = r + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      active_keys = next_keys;
      active_since = next_since;
      _M0MPC15array5Array4pushGlE(timeline, new _M0TP211dsju_2dsudo10moonpromql17AlertStepSnapshot(t, firing, pending));
      t = BigInt.asUintN(64, t + step_ms);
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRP211dsju_2dsudo10moonpromql17AlertStepSnapshotERPC15error5ErrorE2Ok(timeline);
}
function _M0FP211dsju_2dsudo10moonpromql19eval__range_2einner(tsdb, expr, start_ms, end_ms, step_ms, lookback_ms, eval_interval_ms, range_mode) {
  return _M0FP211dsju_2dsudo10moonpromql16eval__range__ctx(tsdb, expr, start_ms, end_ms, step_ms, lookback_ms, eval_interval_ms, range_mode, start_ms, end_ms);
}
function _M0FP211dsju_2dsudo10moonpromql11eval__range(tsdb, expr, start_ms, end_ms, step_ms, lookback_ms$46$opt, eval_interval_ms$46$opt, range_mode$46$opt) {
  let lookback_ms;
  if (lookback_ms$46$opt === undefined) {
    lookback_ms = 300000n;
  } else {
    const _Some = lookback_ms$46$opt;
    lookback_ms = _Some;
  }
  let eval_interval_ms;
  if (eval_interval_ms$46$opt === undefined) {
    eval_interval_ms = 60000n;
  } else {
    const _Some = eval_interval_ms$46$opt;
    eval_interval_ms = _Some;
  }
  let range_mode;
  if (range_mode$46$opt === undefined) {
    range_mode = 0;
  } else {
    const _Some = range_mode$46$opt;
    range_mode = _Some;
  }
  return _M0FP211dsju_2dsudo10moonpromql19eval__range_2einner(tsdb, expr, start_ms, end_ms, step_ms, lookback_ms, eval_interval_ms, range_mode);
}
function _M0FP211dsju_2dsudo10moonpromql15upsert__samples(target, incoming) {
  let _tmp = 0;
  while (true) {
    const j = _tmp;
    if (j < incoming.len) {
      if (j < 0 || j >= incoming.len) {
        $panic();
      }
      const pt = incoming.buf[j];
      let replaced = false;
      let _tmp$2 = 0;
      while (true) {
        const k = _tmp$2;
        if (k < target.len) {
          if (k < 0 || k >= target.len) {
            $panic();
          }
          if (BigInt.asUintN(64, target.buf[k].ts_ms) === BigInt.asUintN(64, pt.ts_ms)) {
            if (k < 0 || k >= target.len) {
              $panic();
            }
            target.buf[k] = pt;
            replaced = true;
            break;
          }
          _tmp$2 = k + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (!replaced) {
        _M0MPC15array5Array4pushGlE(target, pt);
      }
      _tmp = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array8sort__byGlE(target, (a, b) => $compare_int64(a.ts_ms, b.ts_ms));
}
function _M0MP211dsju_2dsudo10moonpromql4Tsdb11add__series(self, labels, samples) {
  const dedup = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql6SampleE([], 0);
  _M0FP211dsju_2dsudo10moonpromql15upsert__samples(dedup, samples);
  const sig = _M0MP211dsju_2dsudo10moonpromql6Labels9signature(labels);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.series.len) {
      const _bind = self.series;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      if (_M0MP211dsju_2dsudo10moonpromql6Labels9signature(_bind.buf[i].labels) === sig) {
        const _bind$2 = self.series;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        _M0FP211dsju_2dsudo10moonpromql15upsert__samples(_bind$2.buf[i].samples, dedup);
        return undefined;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGlE(self.series, new _M0TP211dsju_2dsudo10moonpromql6Series(labels, dedup, new _M0TPB5ArrayGlE([], 0)));
}
function _M0FP211dsju_2dsudo10moonpromql30eval__recording__rules_2einner(tsdb, group_name, rules, start_ms, end_ms, step_ms, lookback_ms, range_mode) {
  let total_written = 0;
  let _tmp = 0;
  while (true) {
    const r = _tmp;
    if (r < rules.len) {
      if (r < 0 || r >= rules.len) {
        $panic();
      }
      const rule = rules.buf[r];
      const _bind = _M0FP211dsju_2dsudo10moonpromql5parse(rule.expr_str);
      let ast;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        ast = _ok._0;
      } else {
        return _bind;
      }
      const _bind$2 = _M0FP211dsju_2dsudo10moonpromql19eval__range_2einner(tsdb, ast, start_ms, end_ms, step_ms, lookback_ms, step_ms, range_mode);
      let series_list;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        series_list = _ok._0;
      } else {
        return _bind$2;
      }
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < series_list.len) {
          if (i < 0 || i >= series_list.len) {
            $panic();
          }
          const s = series_list.buf[i];
          let lbls = _M0MP211dsju_2dsudo10moonpromql6Labels3set(s.labels, "__name__", rule.record);
          let _tmp$3 = 0;
          while (true) {
            const k = _tmp$3;
            if (k < rule.labels.len) {
              const _tmp$4 = lbls;
              const _bind$3 = rule.labels;
              if (k < 0 || k >= _bind$3.len) {
                $panic();
              }
              const _tmp$5 = _bind$3.buf[k]._0;
              const _bind$4 = rule.labels;
              if (k < 0 || k >= _bind$4.len) {
                $panic();
              }
              lbls = _M0MP211dsju_2dsudo10moonpromql6Labels3set(_tmp$4, _tmp$5, _bind$4.buf[k]._1);
              _tmp$3 = k + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0MP211dsju_2dsudo10moonpromql4Tsdb11add__series(tsdb, lbls, s.samples);
          total_written = total_written + s.samples.len | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = r + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql15RuleGroupResultRPC15error5ErrorE2Ok(new _M0TP211dsju_2dsudo10moonpromql15RuleGroupResult(group_name, rules.len, total_written));
}
function _M0FP211dsju_2dsudo10moonpromql20float__values__match(actual, expected, tol) {
  return expected !== expected ? actual !== actual : expected > _M0FPB18double__max__value ? actual > _M0FPB18double__max__value : expected < _M0FPB18double__min__value ? actual < _M0FPB18double__min__value : !(actual !== actual) && Math.abs(actual - expected) <= tol;
}
function _M0FP211dsju_2dsudo10moonpromql16format__duration(ms) {
  if (BigInt.asUintN(64, ms) === BigInt.asUintN(64, 0n)) {
    return "0s";
  }
  let rem = BigInt.asIntN(64, ms) < BigInt.asIntN(64, 0n) ? BigInt.asUintN(64, -ms) : ms;
  const neg = BigInt.asIntN(64, ms) < BigInt.asIntN(64, 0n);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  if (neg) {
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 45);
  }
  let units_buf = [_M0FP211dsju_2dsudo10moonpromql16format__durationN5tupleS4481, _M0FP211dsju_2dsudo10moonpromql16format__durationN5tupleS4482, _M0FP211dsju_2dsudo10moonpromql16format__durationN5tupleS4483, _M0FP211dsju_2dsudo10moonpromql16format__durationN5tupleS4484, _M0FP211dsju_2dsudo10moonpromql16format__durationN5tupleS4485, _M0FP211dsju_2dsudo10moonpromql16format__durationN5tupleS4486, _M0FP211dsju_2dsudo10moonpromql16format__durationN5tupleS4487];
  let units_len = 7;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < units_len) {
      if (i < 0 || i >= units_len) {
        $panic();
      }
      const _bind = units_buf[i];
      const _u = _bind._0;
      const _name = _bind._1;
      if (BigInt.asIntN(64, rem) >= BigInt.asIntN(64, _u)) {
        if (_u === 0n) {
          $panic();
        }
        const q = BigInt.asUintN(64, BigInt.asIntN(64, rem) / BigInt.asIntN(64, _u));
        if (_u === 0n) {
          $panic();
        }
        rem = BigInt.asUintN(64, BigInt.asIntN(64, rem) % BigInt.asIntN(64, _u));
        const _p = _M0MPC15int645Int6418to__string_2einner(q, 10);
        buf.val = `${buf.val}${_p}`;
        buf.val = `${buf.val}${_name}`;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0MP211dsju_2dsudo10moonpromql4Tsdb11add__sample(self, labels, ts_ms, value) {
  _M0MP211dsju_2dsudo10moonpromql4Tsdb11add__series(self, labels, new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql6SampleE([new _M0TP211dsju_2dsudo10moonpromql6Sample(ts_ms, value)], 1));
}
function _M0FP211dsju_2dsudo10moonpromql27materialize__alerts__series(tsdb, snaps) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < snaps.len) {
      if (i < 0 || i >= snaps.len) {
        $panic();
      }
      const snap = snaps.buf[i];
      let _tmp$2 = 0;
      while (true) {
        const p = _tmp$2;
        if (p < snap.pending.len) {
          const _bind = snap.pending;
          if (p < 0 || p >= _bind.len) {
            $panic();
          }
          const inst = _bind.buf[p];
          const al_lbl = _M0MP211dsju_2dsudo10moonpromql6Labels3set(_M0MP211dsju_2dsudo10moonpromql6Labels3set(inst.labels, "__name__", "ALERTS"), "alertstate", "pending");
          const fs_lbl = _M0MP211dsju_2dsudo10moonpromql6Labels3set(inst.labels, "__name__", "ALERTS_FOR_STATE");
          _M0MP211dsju_2dsudo10moonpromql4Tsdb11add__sample(tsdb, al_lbl, snap.ts_ms, 1);
          _M0MP211dsju_2dsudo10moonpromql4Tsdb11add__sample(tsdb, fs_lbl, snap.ts_ms, $f64_convert_i64(BigInt.asIntN(64, inst.active_since_ms)) / 1000);
          _tmp$2 = p + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$3 = 0;
      while (true) {
        const f = _tmp$3;
        if (f < snap.firing.len) {
          const _bind = snap.firing;
          if (f < 0 || f >= _bind.len) {
            $panic();
          }
          const inst = _bind.buf[f];
          const al_lbl = _M0MP211dsju_2dsudo10moonpromql6Labels3set(_M0MP211dsju_2dsudo10moonpromql6Labels3set(inst.labels, "__name__", "ALERTS"), "alertstate", "firing");
          const fs_lbl = _M0MP211dsju_2dsudo10moonpromql6Labels3set(inst.labels, "__name__", "ALERTS_FOR_STATE");
          _M0MP211dsju_2dsudo10moonpromql4Tsdb11add__sample(tsdb, al_lbl, snap.ts_ms, 1);
          _M0MP211dsju_2dsudo10moonpromql4Tsdb11add__sample(tsdb, fs_lbl, snap.ts_ms, $f64_convert_i64(BigInt.asIntN(64, inst.active_since_ms)) / 1000);
          _tmp$3 = f + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP211dsju_2dsudo10moonpromql22query__instant_2einner(tsdb, promql, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode) {
  const _bind = _M0FP211dsju_2dsudo10moonpromql5parse(promql);
  let ast;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    ast = _ok._0;
  } else {
    return _bind;
  }
  return _M0FP211dsju_2dsudo10moonpromql21eval__instant_2einner(tsdb, ast, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode);
}
function _M0FP211dsju_2dsudo10moonpromql14query__instant(tsdb, promql, eval_ts_ms, lookback_ms$46$opt, eval_interval_ms$46$opt, range_mode$46$opt) {
  let lookback_ms;
  if (lookback_ms$46$opt === undefined) {
    lookback_ms = 300000n;
  } else {
    const _Some = lookback_ms$46$opt;
    lookback_ms = _Some;
  }
  let eval_interval_ms;
  if (eval_interval_ms$46$opt === undefined) {
    eval_interval_ms = 60000n;
  } else {
    const _Some = eval_interval_ms$46$opt;
    eval_interval_ms = _Some;
  }
  let range_mode;
  if (range_mode$46$opt === undefined) {
    range_mode = 0;
  } else {
    const _Some = range_mode$46$opt;
    range_mode = _Some;
  }
  return _M0FP211dsju_2dsudo10moonpromql22query__instant_2einner(tsdb, promql, eval_ts_ms, lookback_ms, eval_interval_ms, range_mode);
}
function _M0MP211dsju_2dsudo10moonpromql6Labels20from__prom__selector(raw) {
  const s = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined));
  if (s === "" || s === "{}") {
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql6LabelsRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(_M0MP211dsju_2dsudo10moonpromql6Labels5empty());
  }
  const _bind = _M0FP211dsju_2dsudo10moonpromql5parse(s);
  let expr;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    expr = _ok._0;
  } else {
    return _bind;
  }
  if (expr.$tag === 2) {
    const _VectorSelector = expr;
    const _metric = _VectorSelector._0;
    const _matchers = _VectorSelector._1;
    const pairs = new _M0TPB5ArrayGUssEE([], 0);
    const _p = "";
    if (!(_metric === _p)) {
      _M0MPC15array5Array4pushGlE(pairs, { _0: "__name__", _1: _metric });
    }
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _matchers.len) {
        if (i < 0 || i >= _matchers.len) {
          $panic();
        }
        const _tmp$2 = _matchers.buf[i].name;
        if (i < 0 || i >= _matchers.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGlE(pairs, { _0: _tmp$2, _1: _matchers.buf[i].value });
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql6LabelsRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(_M0MP211dsju_2dsudo10moonpromql6Labels11from__pairs(pairs));
  } else {
    return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql6LabelsRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(0, `invalid label selector: ${raw}`));
  }
}
function _M0MP211dsju_2dsudo10moonpromql6Labels16to__prom__string(self) {
  const metric = _M0MP211dsju_2dsudo10moonpromql6Labels3get(self, "__name__");
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  buf.val = `${buf.val}${metric}`;
  const non_name = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql9LabelPairE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.pairs.len) {
      const _bind = self.pairs;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _p = _bind.buf[i].name;
      const _p$2 = "__name__";
      if (!(_p === _p$2)) {
        const _bind$2 = self.pairs;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGlE(non_name, _bind$2.buf[i]);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (non_name.len > 0 || metric === "") {
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < non_name.len) {
        if (i > 0) {
          const _p = ", ";
          buf.val = `${buf.val}${_p}`;
        }
        if (i < 0 || i >= non_name.len) {
          $panic();
        }
        const _p = non_name.buf[i].name;
        buf.val = `${buf.val}${_p}`;
        const _p$2 = "=\"";
        buf.val = `${buf.val}${_p$2}`;
        if (i < 0 || i >= non_name.len) {
          $panic();
        }
        const _p$3 = non_name.buf[i].value;
        buf.val = `${buf.val}${_p$3}`;
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
  }
  return buf.val;
}
function _M0FP211dsju_2dsudo10moonpromql21sample__labels__match(actual, expected_prom) {
  let parsed;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0MP211dsju_2dsudo10moonpromql6Labels20from__prom__selector(expected_prom);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        parsed = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    parsed = undefined;
  }
  if (parsed === undefined) {
    return _M0MP211dsju_2dsudo10moonpromql6Labels16to__prom__string(actual) === expected_prom;
  } else {
    const _Some = parsed;
    const _exp_lbl = _Some;
    return _M0IP211dsju_2dsudo10moonpromql6LabelsPB2Eq5equal(actual, _exp_lbl);
  }
}
function _M0FP211dsju_2dsudo10moonpromql24snapshot__at__or__before(snaps, eval_time_ms) {
  let best = undefined;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < snaps.len) {
      if (i < 0 || i >= snaps.len) {
        $panic();
      }
      if (BigInt.asIntN(64, snaps.buf[i].ts_ms) <= BigInt.asIntN(64, eval_time_ms)) {
        if (i < 0 || i >= snaps.len) {
          $panic();
        }
        best = snaps.buf[i];
      } else {
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return best;
}
function _M0FP211dsju_2dsudo10moonpromql16parse__uint__str(s) {
  const chars = _M0MPC16string6String9to__array(s);
  if (chars.len === 0) {
    return new _M0DTPC16result6ResultGiRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(0, "empty integer"));
  }
  let v = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < chars.len) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      const _p = chars.buf[i];
      if (!(_p >= 48 && _p <= 57)) {
        return new _M0DTPC16result6ResultGiRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(i, `expected integer: ${s}`));
      }
      const _tmp$2 = Math.imul(v, 10) | 0;
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      v = _tmp$2 + (chars.buf[i] - 48 | 0) | 0;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGiRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(v);
}
function _M0FP211dsju_2dsudo10moonpromql9split__ws(s) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const chars = _M0MPC16string6String9to__array(s);
  let i = 0;
  while (true) {
    if (i < chars.len) {
      while (true) {
        let _tmp;
        if (i < chars.len) {
          let _tmp$2;
          const _bind = i;
          if (_bind < 0 || _bind >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind] === 32) {
            _tmp$2 = true;
          } else {
            let _tmp$3;
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$2] === 9) {
              _tmp$3 = true;
            } else {
              const _bind$3 = i;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              _tmp$3 = chars.buf[_bind$3] === 13;
            }
            _tmp$2 = _tmp$3;
          }
          _tmp = _tmp$2;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const start = i;
      while (true) {
        let _tmp;
        if (i < chars.len) {
          let _tmp$2;
          const _bind = i;
          if (_bind < 0 || _bind >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind] !== 32) {
            let _tmp$3;
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$2] !== 9) {
              const _bind$3 = i;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              _tmp$3 = chars.buf[_bind$3] !== 13;
            } else {
              _tmp$3 = false;
            }
            _tmp$2 = _tmp$3;
          } else {
            _tmp$2 = false;
          }
          _tmp = _tmp$2;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (i > start) {
        const _bind = i;
        const _bind$2 = chars.len;
        const _bind$3 = start < 0 ? 0 : start > _bind$2 ? _bind$2 : start;
        const _bind$4 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
        _M0MPC15array5Array4pushGlE(out, _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$3, _bind$4 > _bind$3 ? _bind$4 : _bind$3)));
      }
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP211dsju_2dsudo10moonpromql17upsert__stale__ts(target, incoming) {
  let _tmp = 0;
  while (true) {
    const j = _tmp;
    if (j < incoming.len) {
      if (j < 0 || j >= incoming.len) {
        $panic();
      }
      const ts = incoming.buf[j];
      if (!_M0MPC15array5Array8containsGlE(target, ts)) {
        _M0MPC15array5Array4pushGlE(target, ts);
      }
      _tmp = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array8sort__byGlE(target, (a, b) => $compare_int64(a, b));
}
function _M0MP211dsju_2dsudo10moonpromql4Tsdb19add__stale__markers(self, labels, markers) {
  if (markers.len === 0) {
    return undefined;
  }
  const dedup = new _M0TPB5ArrayGlE([], 0);
  _M0FP211dsju_2dsudo10moonpromql17upsert__stale__ts(dedup, markers);
  const sig = _M0MP211dsju_2dsudo10moonpromql6Labels9signature(labels);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.series.len) {
      const _bind = self.series;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      if (_M0MP211dsju_2dsudo10moonpromql6Labels9signature(_bind.buf[i].labels) === sig) {
        const _bind$2 = self.series;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        _M0FP211dsju_2dsudo10moonpromql17upsert__stale__ts(_bind$2.buf[i].stale_ts, dedup);
        return undefined;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGlE(self.series, new _M0TP211dsju_2dsudo10moonpromql6Series(labels, new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql6SampleE([], 0), dedup));
}
function _M0MP211dsju_2dsudo10moonpromql4Tsdb18load__prom__series(self, interval_ms, line) {
  const trimmed = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(line, undefined));
  if (trimmed === "" || _M0MPC16string6String11has__prefix(trimmed, _M0MP211dsju_2dsudo10moonpromql4Tsdb18load__prom__seriesN6recordS4610)) {
    return new _M0DTPC16result6ResultGuRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(undefined);
  }
  const chars = _M0MPC16string6String9to__array(trimmed);
  const len = chars.len;
  let split_at = 0;
  let in_brace = false;
  let in_quote = false;
  while (true) {
    if (split_at < len) {
      const _bind = split_at;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const c = chars.buf[_bind];
      if (c === 34) {
        in_quote = !in_quote;
      } else {
        if (!in_quote) {
          if (c === 123) {
            in_brace = true;
          } else {
            if (c === 125) {
              in_brace = false;
              split_at = split_at + 1 | 0;
              break;
            } else {
              if (!in_brace && (c === 32 || c === 9)) {
                break;
              }
            }
          }
        }
      }
      split_at = split_at + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind = split_at;
  const _bind$2 = chars.len;
  const _bind$3 = 0 > _bind$2 ? _bind$2 : 0;
  const _bind$4 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
  const selector_str = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$3, _bind$4 > _bind$3 ? _bind$4 : _bind$3));
  const _bind$5 = split_at;
  const _bind$6 = chars.len;
  const _bind$7 = _bind$5 < 0 ? 0 : _bind$5 > _bind$6 ? _bind$6 : _bind$5;
  const _bind$8 = len < 0 ? 0 : len > _bind$6 ? _bind$6 : len;
  const values_str = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$7, _bind$8 > _bind$7 ? _bind$8 : _bind$7));
  const _bind$9 = _M0FP211dsju_2dsudo10moonpromql5parse(selector_str);
  let expr;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    expr = _ok._0;
  } else {
    return _bind$9;
  }
  let labels;
  if (expr.$tag === 2) {
    const _VectorSelector = expr;
    const _metric = _VectorSelector._0;
    const _matchers = _VectorSelector._1;
    const pairs = new _M0TPB5ArrayGUssEE([], 0);
    const _p = "";
    if (!(_metric === _p)) {
      _M0MPC15array5Array4pushGlE(pairs, { _0: "__name__", _1: _metric });
    }
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _matchers.len) {
        if (i < 0 || i >= _matchers.len) {
          $panic();
        }
        const _tmp$2 = _matchers.buf[i].name;
        if (i < 0 || i >= _matchers.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGlE(pairs, { _0: _tmp$2, _1: _matchers.buf[i].value });
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    labels = _M0MP211dsju_2dsudo10moonpromql6Labels11from__pairs(pairs);
  } else {
    return new _M0DTPC16result6ResultGuRP211dsju_2dsudo10moonpromql10ParseErrorE3Err(new _M0DTPC15error5Error50dsju_2dsudo_2fmoonpromql_2eParseError_2eParseError(0, "invalid series selector in load_prom_series"));
  }
  const tokens = _M0FP211dsju_2dsudo10moonpromql9split__ws(values_str);
  const samples = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql6SampleE([], 0);
  const stale_markers = new _M0TPB5ArrayGlE([], 0);
  let step_idx = 0n;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < tokens.len) {
      _L: {
        if (i < 0 || i >= tokens.len) {
          $panic();
        }
        const tok = tokens.buf[i];
        if (tok === "_") {
          step_idx = BigInt.asUintN(64, step_idx + 1n);
          break _L;
        }
        if (_M0MPC16string6String11has__prefix(tok, _M0MP211dsju_2dsudo10moonpromql4Tsdb18load__prom__seriesN6recordS4611)) {
          const _bind$10 = _M0MPC16string6String9to__array(tok);
          const _bind$11 = _bind$10.len;
          const _bind$12 = 2 > _bind$11 ? _bind$11 : 2;
          const _bind$13 = _M0FP211dsju_2dsudo10moonpromql16parse__uint__str(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(_bind$10.buf, _bind$12, _bind$11)));
          let count;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            count = _ok._0;
          } else {
            return _bind$13;
          }
          step_idx = BigInt.asUintN(64, step_idx + BigInt.asUintN(64, BigInt(count)));
          break _L;
        }
        if (tok === "stale") {
          _M0MPC15array5Array4pushGlE(stale_markers, BigInt.asUintN(64, step_idx * interval_ms));
          step_idx = BigInt.asUintN(64, step_idx + 1n);
          break _L;
        }
        if (_M0MPC16string6String11has__prefix(tok, _M0MP211dsju_2dsudo10moonpromql4Tsdb18load__prom__seriesN6recordS4612)) {
          const _bind$10 = _M0MPC16string6String9to__array(tok);
          const _bind$11 = _bind$10.len;
          const _bind$12 = 6 > _bind$11 ? _bind$11 : 6;
          const _bind$13 = _M0FP211dsju_2dsudo10moonpromql16parse__uint__str(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(_bind$10.buf, _bind$12, _bind$11)));
          let count;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            count = _ok._0;
          } else {
            return _bind$13;
          }
          let _tmp$2 = 0;
          while (true) {
            const k = _tmp$2;
            if (k < count) {
              _M0MPC15array5Array4pushGlE(stale_markers, BigInt.asUintN(64, step_idx * interval_ms));
              step_idx = BigInt.asUintN(64, step_idx + 1n);
              _tmp$2 = k + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break _L;
        }
        const tc = _M0MPC16string6String9to__array(tok);
        let x_pos = -1;
        let _tmp$2 = 0;
        while (true) {
          const j = _tmp$2;
          if (j < tc.len) {
            if (j < 0 || j >= tc.len) {
              $panic();
            }
            if (tc.buf[j] === 120) {
              x_pos = j;
              break;
            }
            _tmp$2 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (x_pos > 0) {
          const _bind$10 = x_pos;
          const _bind$11 = tc.len;
          const _bind$12 = 0 > _bind$11 ? _bind$11 : 0;
          const _bind$13 = _bind$10 < 0 ? 0 : _bind$10 > _bind$11 ? _bind$11 : _bind$10;
          const left = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(tc.buf, _bind$12, _bind$13 > _bind$12 ? _bind$13 : _bind$12));
          const _bind$14 = x_pos + 1 | 0;
          const _bind$15 = tc.len;
          const _bind$16 = _bind$14 < 0 ? 0 : _bind$14 > _bind$15 ? _bind$15 : _bind$14;
          const _bind$17 = _M0FP211dsju_2dsudo10moonpromql16parse__uint__str(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(tc.buf, _bind$16, _bind$15)));
          let count;
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            count = _ok._0;
          } else {
            return _bind$17;
          }
          const lc = _M0MPC16string6String9to__array(left);
          let op_pos = -1;
          let is_sub = false;
          let _tmp$3 = 1;
          while (true) {
            const j = _tmp$3;
            if (j < lc.len) {
              let _tmp$4;
              let _tmp$5;
              if (j < 0 || j >= lc.len) {
                $panic();
              }
              if (lc.buf[j] === 43) {
                _tmp$5 = true;
              } else {
                if (j < 0 || j >= lc.len) {
                  $panic();
                }
                _tmp$5 = lc.buf[j] === 45;
              }
              if (_tmp$5) {
                let _tmp$6;
                const _bind$18 = j - 1 | 0;
                if (_bind$18 < 0 || _bind$18 >= lc.len) {
                  $panic();
                }
                if (lc.buf[_bind$18] !== 101) {
                  const _bind$19 = j - 1 | 0;
                  if (_bind$19 < 0 || _bind$19 >= lc.len) {
                    $panic();
                  }
                  _tmp$6 = lc.buf[_bind$19] !== 69;
                } else {
                  _tmp$6 = false;
                }
                _tmp$4 = _tmp$6;
              } else {
                _tmp$4 = false;
              }
              if (_tmp$4) {
                op_pos = j;
                if (j < 0 || j >= lc.len) {
                  $panic();
                }
                is_sub = lc.buf[j] === 45;
                break;
              }
              _tmp$3 = j + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (op_pos > 0) {
            const _bind$18 = op_pos;
            const _bind$19 = lc.len;
            const _bind$20 = 0 > _bind$19 ? _bind$19 : 0;
            const _bind$21 = _bind$18 < 0 ? 0 : _bind$18 > _bind$19 ? _bind$19 : _bind$18;
            const _bind$22 = _M0FP211dsju_2dsudo10moonpromql17parse__float__str(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(lc.buf, _bind$20, _bind$21 > _bind$20 ? _bind$21 : _bind$20)), 0);
            let base;
            if (_bind$22.$tag === 1) {
              const _ok = _bind$22;
              base = _ok._0;
            } else {
              return _bind$22;
            }
            const _bind$23 = op_pos + 1 | 0;
            const _bind$24 = lc.len;
            const _bind$25 = _bind$23 < 0 ? 0 : _bind$23 > _bind$24 ? _bind$24 : _bind$23;
            const _bind$26 = _M0FP211dsju_2dsudo10moonpromql17parse__float__str(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(lc.buf, _bind$25, _bind$24)), 0);
            let delta;
            if (_bind$26.$tag === 1) {
              const _ok = _bind$26;
              delta = _ok._0;
            } else {
              return _bind$26;
            }
            const signed_delta = is_sub ? -delta : delta;
            let _tmp$4 = 0;
            while (true) {
              const k = _tmp$4;
              if (k <= count) {
                _M0MPC15array5Array4pushGlE(samples, new _M0TP211dsju_2dsudo10moonpromql6Sample(BigInt.asUintN(64, step_idx * interval_ms), base + signed_delta * (k + 0)));
                step_idx = BigInt.asUintN(64, step_idx + 1n);
                _tmp$4 = k + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            const _bind$18 = _M0FP211dsju_2dsudo10moonpromql17parse__float__str(left, 0);
            let base;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              base = _ok._0;
            } else {
              return _bind$18;
            }
            let _tmp$4 = 0;
            while (true) {
              const k = _tmp$4;
              if (k <= count) {
                _M0MPC15array5Array4pushGlE(samples, new _M0TP211dsju_2dsudo10moonpromql6Sample(BigInt.asUintN(64, step_idx * interval_ms), base));
                step_idx = BigInt.asUintN(64, step_idx + 1n);
                _tmp$4 = k + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          }
        } else {
          const _bind$10 = _M0FP211dsju_2dsudo10moonpromql17parse__float__str(tok, 0);
          let val;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            val = _ok._0;
          } else {
            return _bind$10;
          }
          _M0MPC15array5Array4pushGlE(samples, new _M0TP211dsju_2dsudo10moonpromql6Sample(BigInt.asUintN(64, step_idx * interval_ms), val));
          step_idx = BigInt.asUintN(64, step_idx + 1n);
        }
        break _L;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (samples.len > 0 || stale_markers.len === 0) {
    _M0MP211dsju_2dsudo10moonpromql4Tsdb11add__series(self, labels, samples);
  }
  if (stale_markers.len > 0) {
    _M0MP211dsju_2dsudo10moonpromql4Tsdb19add__stale__markers(self, labels, stale_markers);
  }
  return new _M0DTPC16result6ResultGuRP211dsju_2dsudo10moonpromql10ParseErrorE2Ok(undefined);
}
function _M0MP211dsju_2dsudo10moonpromql4Tsdb3new() {
  return new _M0TP211dsju_2dsudo10moonpromql4Tsdb(new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql6SeriesE([], 0));
}
function _M0FP211dsju_2dsudo10moonpromql27run__promtool__yaml_2einner(suite_name, yaml_text, lookback_ms, range_mode) {
  const _bind = _M0FP211dsju_2dsudo10moonpromql21parse__promtool__yaml(yaml_text);
  let suite;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    suite = _ok._0;
  } else {
    return _bind;
  }
  const eval_step = suite.evaluation_interval_ms;
  let passed = 0;
  let failed = 0;
  const failures = new _M0TPB5ArrayGsE([], 0);
  let _tmp = 0;
  while (true) {
    const g = _tmp;
    if (g < suite.test_groups.len) {
      const _bind$2 = suite.test_groups;
      if (g < 0 || g >= _bind$2.len) {
        $panic();
      }
      const tg = _bind$2.buf[g];
      const db = _M0MP211dsju_2dsudo10moonpromql4Tsdb3new();
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < tg.input_series.len) {
          const _tmp$3 = tg.series_interval_ms;
          const _bind$3 = tg.input_series;
          if (i < 0 || i >= _bind$3.len) {
            $panic();
          }
          const _bind$4 = _M0MP211dsju_2dsudo10moonpromql4Tsdb18load__prom__series(db, _tmp$3, _bind$3.buf[i]);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let max_ts = 0n;
      let _tmp$3 = 0;
      while (true) {
        const i = _tmp$3;
        if (i < tg.expr_tests.len) {
          const _bind$3 = tg.expr_tests;
          if (i < 0 || i >= _bind$3.len) {
            $panic();
          }
          if (BigInt.asIntN(64, _bind$3.buf[i].eval_time_ms) > BigInt.asIntN(64, max_ts)) {
            const _bind$4 = tg.expr_tests;
            if (i < 0 || i >= _bind$4.len) {
              $panic();
            }
            max_ts = _bind$4.buf[i].eval_time_ms;
          }
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$4 = 0;
      while (true) {
        const i = _tmp$4;
        if (i < tg.alert_tests.len) {
          const _bind$3 = tg.alert_tests;
          if (i < 0 || i >= _bind$3.len) {
            $panic();
          }
          if (BigInt.asIntN(64, _bind$3.buf[i].eval_time_ms) > BigInt.asIntN(64, max_ts)) {
            const _bind$4 = tg.alert_tests;
            if (i < 0 || i >= _bind$4.len) {
              $panic();
            }
            max_ts = _bind$4.buf[i].eval_time_ms;
          }
          _tmp$4 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (suite.recording_rules.len > 0) {
        const _bind$3 = _M0FP211dsju_2dsudo10moonpromql30eval__recording__rules_2einner(db, `${suite_name}:${tg.name}`, suite.recording_rules, 0n, max_ts, eval_step, lookback_ms, range_mode);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
      }
      let snaps;
      if (suite.alert_rules.len > 0) {
        const _bind$3 = _M0FP211dsju_2dsudo10moonpromql26eval__alert__rules_2einner(db, suite.alert_rules, 0n, max_ts, eval_step, lookback_ms, range_mode);
        let evaluated_snaps;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          evaluated_snaps = _ok._0;
        } else {
          return _bind$3;
        }
        _M0FP211dsju_2dsudo10moonpromql27materialize__alerts__series(db, evaluated_snaps);
        snaps = evaluated_snaps;
      } else {
        snaps = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql17AlertStepSnapshotE([], 0);
      }
      let _tmp$5 = 0;
      while (true) {
        const i = _tmp$5;
        if (i < tg.expr_tests.len) {
          const _bind$3 = tg.expr_tests;
          if (i < 0 || i >= _bind$3.len) {
            $panic();
          }
          const tc = _bind$3.buf[i];
          const _bind$4 = _M0FP211dsju_2dsudo10moonpromql22query__instant_2einner(db, tc.expr, tc.eval_time_ms, lookback_ms, eval_step, range_mode);
          let val;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            val = _ok._0;
          } else {
            return _bind$4;
          }
          switch (val.$tag) {
            case 2: {
              const _Vector = val;
              const _vs = _Vector._0;
              let ok = _vs.len === tc.expected.len;
              if (ok) {
                const used = _M0MPC15array5Array4makeGbE(_vs.len, false);
                let _tmp$6 = 0;
                while (true) {
                  const e = _tmp$6;
                  if (e < tc.expected.len) {
                    const _bind$5 = tc.expected;
                    if (e < 0 || e >= _bind$5.len) {
                      $panic();
                    }
                    const exp = _bind$5.buf[e];
                    let found = false;
                    let _tmp$7 = 0;
                    while (true) {
                      const a = _tmp$7;
                      if (a < _vs.len) {
                        let _tmp$8;
                        if (a < 0 || a >= used.len) {
                          $panic();
                        }
                        if (!used.buf[a]) {
                          let _tmp$9;
                          if (a < 0 || a >= _vs.len) {
                            $panic();
                          }
                          if (_M0FP211dsju_2dsudo10moonpromql21sample__labels__match(_vs.buf[a].labels, exp.labels_prom)) {
                            if (a < 0 || a >= _vs.len) {
                              $panic();
                            }
                            _tmp$9 = _M0FP211dsju_2dsudo10moonpromql20float__values__match(_vs.buf[a].value, exp.value, tc.tolerance);
                          } else {
                            _tmp$9 = false;
                          }
                          _tmp$8 = _tmp$9;
                        } else {
                          _tmp$8 = false;
                        }
                        if (_tmp$8) {
                          if (a < 0 || a >= used.len) {
                            $panic();
                          }
                          used.buf[a] = true;
                          found = true;
                          break;
                        }
                        _tmp$7 = a + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    if (!found) {
                      ok = false;
                      _M0MPC15array5Array4pushGlE(failures, `[${tg.name}] expr '${tc.expr}' at ${_M0FP211dsju_2dsudo10moonpromql16format__duration(tc.eval_time_ms)}: missing expected ${exp.labels_prom}=${String(exp.value)}`);
                      break;
                    }
                    _tmp$6 = e + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
              } else {
                _M0MPC15array5Array4pushGlE(failures, `[${tg.name}] expr '${tc.expr}' at ${_M0FP211dsju_2dsudo10moonpromql16format__duration(tc.eval_time_ms)}: expected ${_M0MPC13int3Int18to__string_2einner(tc.expected.len, 10)} series, got ${_M0MPC13int3Int18to__string_2einner(_vs.len, 10)}`);
              }
              if (ok) {
                passed = passed + 1 | 0;
              } else {
                failed = failed + 1 | 0;
              }
              break;
            }
            case 0: {
              const _Scalar = val;
              const _v = _Scalar._0;
              let _tmp$6;
              if (tc.expected.len === 1) {
                const _bind$5 = tc.expected;
                if (0 >= _bind$5.len) {
                  $panic();
                }
                _tmp$6 = _M0FP211dsju_2dsudo10moonpromql20float__values__match(_v, _bind$5.buf[0].value, tc.tolerance);
              } else {
                _tmp$6 = false;
              }
              if (_tmp$6) {
                passed = passed + 1 | 0;
              } else {
                failed = failed + 1 | 0;
                _M0MPC15array5Array4pushGlE(failures, `[${tg.name}] scalar expr '${tc.expr}' got ${String(_v)}`);
              }
              break;
            }
            default: {
              failed = failed + 1 | 0;
              _M0MPC15array5Array4pushGlE(failures, `[${tg.name}] expr '${tc.expr}' returned unsupported value type`);
            }
          }
          _tmp$5 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (tg.alert_tests.len > 0) {
        let _tmp$6 = 0;
        while (true) {
          const i = _tmp$6;
          if (i < tg.alert_tests.len) {
            _L: {
              const _bind$3 = tg.alert_tests;
              if (i < 0 || i >= _bind$3.len) {
                $panic();
              }
              const at = _bind$3.buf[i];
              const actual_firing = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql13AlertInstanceE([], 0);
              const _bind$4 = _M0FP211dsju_2dsudo10moonpromql24snapshot__at__or__before(snaps, at.eval_time_ms);
              if (_bind$4 === undefined) {
              } else {
                const _Some = _bind$4;
                const _snap = _Some;
                let _tmp$7 = 0;
                while (true) {
                  const f = _tmp$7;
                  if (f < _snap.firing.len) {
                    const _bind$5 = _snap.firing;
                    if (f < 0 || f >= _bind$5.len) {
                      $panic();
                    }
                    if (_bind$5.buf[f].rule_name === at.alertname) {
                      const _bind$6 = _snap.firing;
                      if (f < 0 || f >= _bind$6.len) {
                        $panic();
                      }
                      _M0MPC15array5Array4pushGlE(actual_firing, _bind$6.buf[f]);
                    }
                    _tmp$7 = f + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
              }
              if (actual_firing.len !== at.expected_count) {
                failed = failed + 1 | 0;
                _M0MPC15array5Array4pushGlE(failures, `[${tg.name}] alert '${at.alertname}' at ${_M0FP211dsju_2dsudo10moonpromql16format__duration(at.eval_time_ms)}: expected ${_M0MPC13int3Int18to__string_2einner(at.expected_count, 10)} firing, got ${_M0MPC13int3Int18to__string_2einner(actual_firing.len, 10)}`);
                break _L;
              }
              const used_inst = _M0MPC15array5Array4makeGbE(actual_firing.len, false);
              let all_exp_matched = true;
              let _tmp$7 = 0;
              while (true) {
                const e = _tmp$7;
                if (e < at.expected_alerts.len) {
                  const _bind$5 = at.expected_alerts;
                  if (e < 0 || e >= _bind$5.len) {
                    $panic();
                  }
                  const exp_a = _bind$5.buf[e];
                  let matched_one = false;
                  let _tmp$8 = 0;
                  while (true) {
                    const f = _tmp$8;
                    if (f < actual_firing.len) {
                      let _tmp$9;
                      if (f < 0 || f >= used_inst.len) {
                        $panic();
                      }
                      if (!used_inst.buf[f]) {
                        if (f < 0 || f >= actual_firing.len) {
                          $panic();
                        }
                        _tmp$9 = _M0FP211dsju_2dsudo10moonpromql37alert__instance__matches__expectation(actual_firing.buf[f], exp_a);
                      } else {
                        _tmp$9 = false;
                      }
                      if (_tmp$9) {
                        if (f < 0 || f >= used_inst.len) {
                          $panic();
                        }
                        used_inst.buf[f] = true;
                        matched_one = true;
                        break;
                      }
                      _tmp$8 = f + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  if (!matched_one) {
                    all_exp_matched = false;
                    break;
                  }
                  _tmp$7 = e + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              if (all_exp_matched) {
                passed = passed + 1 | 0;
              } else {
                failed = failed + 1 | 0;
                _M0MPC15array5Array4pushGlE(failures, `[${tg.name}] alert '${at.alertname}' at ${_M0FP211dsju_2dsudo10moonpromql16format__duration(at.eval_time_ms)}: firing alert labels/annotations did not match expectations`);
              }
              break _L;
            }
            _tmp$6 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      _tmp = g + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP211dsju_2dsudo10moonpromql14RuleTestReportRPC15error5ErrorE2Ok(new _M0TP211dsju_2dsudo10moonpromql14RuleTestReport(suite_name, passed, failed, failures));
}
function _M0FP211dsju_2dsudo10moonpromql19run__promtool__yaml(suite_name, yaml_text, lookback_ms$46$opt, range_mode$46$opt) {
  let lookback_ms;
  if (lookback_ms$46$opt === undefined) {
    lookback_ms = 300000n;
  } else {
    const _Some = lookback_ms$46$opt;
    lookback_ms = _Some;
  }
  let range_mode;
  if (range_mode$46$opt === undefined) {
    range_mode = 0;
  } else {
    const _Some = range_mode$46$opt;
    range_mode = _Some;
  }
  return _M0FP211dsju_2dsudo10moonpromql27run__promtool__yaml_2einner(suite_name, yaml_text, lookback_ms, range_mode);
}
function _M0FP211dsju_2dsudo10moonpromql19compute__complexity(expr, depth) {
  let inner;
  _L: {
    let matchers;
    _L$2: {
      _L$3: {
        switch (expr.$tag) {
          case 0: {
            break _L$3;
          }
          case 1: {
            break _L$3;
          }
          case 2: {
            const _VectorSelector = expr;
            const _matchers = _VectorSelector._1;
            matchers = _matchers;
            break _L$2;
          }
          case 3: {
            const _MatrixSelector = expr;
            const _matchers$2 = _MatrixSelector._1;
            matchers = _matchers$2;
            break _L$2;
          }
          case 9: {
            const _ParenExpr = expr;
            const _inner = _ParenExpr._0;
            inner = _inner;
            break _L;
          }
          case 5: {
            const _UnaryExpr = expr;
            const _inner$2 = _UnaryExpr._1;
            inner = _inner$2;
            break _L;
          }
          case 4: {
            const _SubqueryExpr = expr;
            const _inner$3 = _SubqueryExpr._0;
            const c = _M0FP211dsju_2dsudo10moonpromql19compute__complexity(_inner$3, depth + 1 | 0);
            return new _M0TP211dsju_2dsudo10moonpromql15QueryComplexity(c.node_count + 1 | 0, c.max_depth, c.selector_count, c.regex_matcher_count, c.subquery_count + 1 | 0);
          }
          case 6: {
            const _BinaryExpr = expr;
            const _lhs = _BinaryExpr._1;
            const _rhs = _BinaryExpr._2;
            const a = _M0FP211dsju_2dsudo10moonpromql19compute__complexity(_lhs, depth + 1 | 0);
            const b = _M0FP211dsju_2dsudo10moonpromql19compute__complexity(_rhs, depth + 1 | 0);
            return new _M0TP211dsju_2dsudo10moonpromql15QueryComplexity((1 + a.node_count | 0) + b.node_count | 0, a.max_depth > b.max_depth ? a.max_depth : b.max_depth, a.selector_count + b.selector_count | 0, a.regex_matcher_count + b.regex_matcher_count | 0, a.subquery_count + b.subquery_count | 0);
          }
          case 7: {
            const _AggregateExpr = expr;
            const _inner$4 = _AggregateExpr._1;
            const _param = _AggregateExpr._2;
            const a$2 = _M0FP211dsju_2dsudo10moonpromql19compute__complexity(_inner$4, depth + 1 | 0);
            if (_param === undefined) {
              return new _M0TP211dsju_2dsudo10moonpromql15QueryComplexity(a$2.node_count + 1 | 0, a$2.max_depth, a$2.selector_count, a$2.regex_matcher_count, a$2.subquery_count);
            } else {
              const _Some = _param;
              const _p = _Some;
              const b$2 = _M0FP211dsju_2dsudo10moonpromql19compute__complexity(_p, depth + 1 | 0);
              return new _M0TP211dsju_2dsudo10moonpromql15QueryComplexity((1 + a$2.node_count | 0) + b$2.node_count | 0, a$2.max_depth > b$2.max_depth ? a$2.max_depth : b$2.max_depth, a$2.selector_count + b$2.selector_count | 0, a$2.regex_matcher_count + b$2.regex_matcher_count | 0, a$2.subquery_count + b$2.subquery_count | 0);
            }
          }
          default: {
            const _CallExpr = expr;
            const _args = _CallExpr._1;
            let nodes = 1;
            let max_d = depth;
            let sels = 0;
            let regs = 0;
            let subs = 0;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < _args.len) {
                if (i < 0 || i >= _args.len) {
                  $panic();
                }
                const c$2 = _M0FP211dsju_2dsudo10moonpromql19compute__complexity(_args.buf[i], depth + 1 | 0);
                nodes = nodes + c$2.node_count | 0;
                if (c$2.max_depth > max_d) {
                  max_d = c$2.max_depth;
                }
                sels = sels + c$2.selector_count | 0;
                regs = regs + c$2.regex_matcher_count | 0;
                subs = subs + c$2.subquery_count | 0;
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            return new _M0TP211dsju_2dsudo10moonpromql15QueryComplexity(nodes, max_d, sels, regs, subs);
          }
        }
      }
      return new _M0TP211dsju_2dsudo10moonpromql15QueryComplexity(1, depth, 0, 0, 0);
    }
    let re_cnt = 0;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < matchers.len) {
        let _tmp$2;
        if (i < 0 || i >= matchers.len) {
          $panic();
        }
        if (_M0IP211dsju_2dsudo10moonpromql7MatchOpPB2Eq5equal(matchers.buf[i].op, 2)) {
          _tmp$2 = true;
        } else {
          if (i < 0 || i >= matchers.len) {
            $panic();
          }
          _tmp$2 = _M0IP211dsju_2dsudo10moonpromql7MatchOpPB2Eq5equal(matchers.buf[i].op, 3);
        }
        if (_tmp$2) {
          re_cnt = re_cnt + 1 | 0;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0TP211dsju_2dsudo10moonpromql15QueryComplexity(1, depth, 1, re_cnt, 0);
  }
  const c = _M0FP211dsju_2dsudo10moonpromql19compute__complexity(inner, depth + 1 | 0);
  return new _M0TP211dsju_2dsudo10moonpromql15QueryComplexity(c.node_count + 1 | 0, c.max_depth, c.selector_count, c.regex_matcher_count, c.subquery_count);
}
function _M0FP211dsju_2dsudo10moonpromql19analyze__complexity(expr) {
  return _M0FP211dsju_2dsudo10moonpromql19compute__complexity(expr, 1);
}
function _M0FP211dsju_2dsudo10moonpromql12lex__compare(a, b) {
  const ca = _M0MPC16string6String9to__array(a);
  const cb = _M0MPC16string6String9to__array(b);
  const n = ca.len < cb.len ? ca.len : cb.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      if (i < 0 || i >= ca.len) {
        $panic();
      }
      const _tmp$2 = ca.buf[i];
      if (i < 0 || i >= cb.len) {
        $panic();
      }
      if (_tmp$2 !== cb.buf[i]) {
        if (i < 0 || i >= ca.len) {
          $panic();
        }
        const _tmp$3 = ca.buf[i];
        if (i < 0 || i >= cb.len) {
          $panic();
        }
        return _tmp$3 - cb.buf[i] | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return ca.len - cb.len | 0;
}
function _M0FP211dsju_2dsudo10moonpromql19normalize__matchers(matchers) {
  const out = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql12LabelMatcherE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < matchers.len) {
      if (i < 0 || i >= matchers.len) {
        $panic();
      }
      const m = matchers.buf[i];
      if (!_M0MPC15array5Array8containsGRP211dsju_2dsudo10moonpromql12LabelMatcherE(out, m)) {
        _M0MPC15array5Array4pushGlE(out, m);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array8sort__byGlE(out, (a, b) => {
    const c = _M0FP211dsju_2dsudo10moonpromql12lex__compare(a.name, b.name);
    return c !== 0 ? c : _M0FP211dsju_2dsudo10moonpromql12lex__compare(a.value, b.value);
  });
  return out;
}
function _M0FP211dsju_2dsudo10moonpromql14optimize__expr(expr) {
  _L: {
    switch (expr.$tag) {
      case 0: {
        break _L;
      }
      case 1: {
        break _L;
      }
      case 2: {
        const _VectorSelector = expr;
        const _m = _VectorSelector._0;
        const _matchers = _VectorSelector._1;
        const _off = _VectorSelector._2;
        const _at = _VectorSelector._3;
        return new _M0DTP211dsju_2dsudo10moonpromql4Expr14VectorSelector(_m, _M0FP211dsju_2dsudo10moonpromql19normalize__matchers(_matchers), _off, _at);
      }
      case 3: {
        const _MatrixSelector = expr;
        const _m$2 = _MatrixSelector._0;
        const _matchers$2 = _MatrixSelector._1;
        const _r = _MatrixSelector._2;
        const _off$2 = _MatrixSelector._3;
        const _at$2 = _MatrixSelector._4;
        return new _M0DTP211dsju_2dsudo10moonpromql4Expr14MatrixSelector(_m$2, _M0FP211dsju_2dsudo10moonpromql19normalize__matchers(_matchers$2), _r, _off$2, _at$2);
      }
      case 4: {
        const _SubqueryExpr = expr;
        const _inner = _SubqueryExpr._0;
        const _r$2 = _SubqueryExpr._1;
        const _s = _SubqueryExpr._2;
        const _off$3 = _SubqueryExpr._3;
        const _at$3 = _SubqueryExpr._4;
        return new _M0DTP211dsju_2dsudo10moonpromql4Expr12SubqueryExpr(_M0FP211dsju_2dsudo10moonpromql14optimize__expr(_inner), _r$2, _s, _off$3, _at$3);
      }
      case 9: {
        const _ParenExpr = expr;
        const _inner$2 = _ParenExpr._0;
        const _bind = _M0FP211dsju_2dsudo10moonpromql14optimize__expr(_inner$2);
        switch (_bind.$tag) {
          case 0: {
            const _NumberLiteral = _bind;
            const _v = _NumberLiteral._0;
            return new _M0DTP211dsju_2dsudo10moonpromql4Expr13NumberLiteral(_v);
          }
          case 1: {
            const _StringLiteral = _bind;
            const _s$2 = _StringLiteral._0;
            return new _M0DTP211dsju_2dsudo10moonpromql4Expr13StringLiteral(_s$2);
          }
          case 2: {
            const _VectorSelector$2 = _bind;
            const _m$3 = _VectorSelector$2._0;
            const _ms = _VectorSelector$2._1;
            const _off$4 = _VectorSelector$2._2;
            const _at$4 = _VectorSelector$2._3;
            return new _M0DTP211dsju_2dsudo10moonpromql4Expr14VectorSelector(_m$3, _ms, _off$4, _at$4);
          }
          case 3: {
            const _MatrixSelector$2 = _bind;
            const _m$4 = _MatrixSelector$2._0;
            const _ms$2 = _MatrixSelector$2._1;
            const _r$3 = _MatrixSelector$2._2;
            const _off$5 = _MatrixSelector$2._3;
            const _at$5 = _MatrixSelector$2._4;
            return new _M0DTP211dsju_2dsudo10moonpromql4Expr14MatrixSelector(_m$4, _ms$2, _r$3, _off$5, _at$5);
          }
          case 8: {
            const _CallExpr = _bind;
            const _n = _CallExpr._0;
            const _args = _CallExpr._1;
            return new _M0DTP211dsju_2dsudo10moonpromql4Expr8CallExpr(_n, _args);
          }
          default: {
            return new _M0DTP211dsju_2dsudo10moonpromql4Expr9ParenExpr(_bind);
          }
        }
      }
      case 5: {
        const _UnaryExpr = expr;
        const _op = _UnaryExpr._0;
        const _inner$3 = _UnaryExpr._1;
        const opt = _M0FP211dsju_2dsudo10moonpromql14optimize__expr(_inner$3);
        _L$2: {
          if (_op === 0) {
            return opt;
          } else {
            switch (opt.$tag) {
              case 0: {
                const _NumberLiteral$2 = opt;
                const _v$2 = _NumberLiteral$2._0;
                return new _M0DTP211dsju_2dsudo10moonpromql4Expr13NumberLiteral(-_v$2);
              }
              case 5: {
                const _UnaryExpr$2 = opt;
                const _x = _UnaryExpr$2._0;
                if (_x === 1) {
                  return _UnaryExpr$2._1;
                } else {
                  break _L$2;
                }
              }
              default: {
                break _L$2;
              }
            }
          }
        }
        return new _M0DTP211dsju_2dsudo10moonpromql4Expr9UnaryExpr(_op, opt);
      }
      case 6: {
        const _BinaryExpr = expr;
        const _op$2 = _BinaryExpr._0;
        const _lhs = _BinaryExpr._1;
        const _rhs = _BinaryExpr._2;
        const _matching = _BinaryExpr._3;
        const l = _M0FP211dsju_2dsudo10moonpromql14optimize__expr(_lhs);
        const r = _M0FP211dsju_2dsudo10moonpromql14optimize__expr(_rhs);
        _L$3: {
          if (l.$tag === 0) {
            const _NumberLiteral$2 = l;
            const _a = _NumberLiteral$2._0;
            if (r.$tag === 0) {
              const _NumberLiteral$3 = r;
              const _b = _NumberLiteral$3._0;
              if (!_M0MP211dsju_2dsudo10moonpromql5BinOp7is__set(_op$2)) {
                return new _M0DTP211dsju_2dsudo10moonpromql4Expr13NumberLiteral(_M0FP211dsju_2dsudo10moonpromql19eval__scalar__binop(_op$2, _a, _b));
              } else {
                if (_b === 0) {
                  if (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 0) || _M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 1)) {
                    return l;
                  } else {
                    switch (_a) {
                      case 0: {
                        if (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 0)) {
                          return r;
                        } else {
                          break _L$3;
                        }
                      }
                      case 1: {
                        if (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 2)) {
                          return r;
                        } else {
                          break _L$3;
                        }
                      }
                      default: {
                        break _L$3;
                      }
                    }
                  }
                } else {
                  if (_a === 0) {
                    if (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 0)) {
                      return r;
                    } else {
                      if (_b === 1) {
                        if (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 2) || (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 3) || _M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 5))) {
                          return l;
                        } else {
                          break _L$3;
                        }
                      } else {
                        break _L$3;
                      }
                    }
                  } else {
                    if (_b === 1) {
                      if (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 2) || (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 3) || _M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 5))) {
                        return l;
                      } else {
                        if (_a === 1) {
                          if (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 2)) {
                            return r;
                          } else {
                            break _L$3;
                          }
                        } else {
                          break _L$3;
                        }
                      }
                    } else {
                      if (_a === 1) {
                        if (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 2)) {
                          return r;
                        } else {
                          break _L$3;
                        }
                      } else {
                        break _L$3;
                      }
                    }
                  }
                }
              }
            } else {
              switch (_a) {
                case 0: {
                  if (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 0)) {
                    return r;
                  } else {
                    break _L$3;
                  }
                }
                case 1: {
                  if (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 2)) {
                    return r;
                  } else {
                    break _L$3;
                  }
                }
                default: {
                  break _L$3;
                }
              }
            }
          } else {
            if (r.$tag === 0) {
              const _NumberLiteral$2 = r;
              const _x = _NumberLiteral$2._0;
              switch (_x) {
                case 0: {
                  if (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 0) || _M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 1)) {
                    return l;
                  } else {
                    break _L$3;
                  }
                }
                case 1: {
                  if (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 2) || (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 3) || _M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op$2, 5))) {
                    return l;
                  } else {
                    break _L$3;
                  }
                }
                default: {
                  break _L$3;
                }
              }
            } else {
              break _L$3;
            }
          }
        }
        return new _M0DTP211dsju_2dsudo10moonpromql4Expr10BinaryExpr(_op$2, l, r, _matching);
      }
      case 7: {
        const _AggregateExpr = expr;
        const _op$3 = _AggregateExpr._0;
        const _inner$4 = _AggregateExpr._1;
        const _param = _AggregateExpr._2;
        const _grouping = _AggregateExpr._3;
        const opt_inner = _M0FP211dsju_2dsudo10moonpromql14optimize__expr(_inner$4);
        let opt_param;
        if (_param === undefined) {
          opt_param = undefined;
        } else {
          const _Some = _param;
          const _p = _Some;
          opt_param = _M0FP211dsju_2dsudo10moonpromql14optimize__expr(_p);
        }
        return new _M0DTP211dsju_2dsudo10moonpromql4Expr13AggregateExpr(_op$3, opt_inner, opt_param, _grouping);
      }
      default: {
        const _CallExpr$2 = expr;
        const _name = _CallExpr$2._0;
        const _args$2 = _CallExpr$2._1;
        const opt_args = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql4ExprE([], 0);
        let _tmp = 0;
        while (true) {
          const i = _tmp;
          if (i < _args$2.len) {
            if (i < 0 || i >= _args$2.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGlE(opt_args, _M0FP211dsju_2dsudo10moonpromql14optimize__expr(_args$2.buf[i]));
            _tmp = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return new _M0DTP211dsju_2dsudo10moonpromql4Expr8CallExpr(_name, opt_args);
      }
    }
  }
  return expr;
}
function _M0FP211dsju_2dsudo10moonpromql17is__counter__name(metric) {
  return _M0MPC16string6String11has__suffix(metric, _M0FP211dsju_2dsudo10moonpromql17is__counter__nameN6recordS4920) || (_M0MPC16string6String11has__suffix(metric, _M0FP211dsju_2dsudo10moonpromql17is__counter__nameN6recordS4921) || (_M0MPC16string6String11has__suffix(metric, _M0FP211dsju_2dsudo10moonpromql17is__counter__nameN6recordS4922) || _M0MPC16string6String11has__suffix(metric, _M0FP211dsju_2dsudo10moonpromql17is__counter__nameN6recordS4923)));
}
function _M0MP211dsju_2dsudo10moonpromql7MatchOp6symbol(self) {
  switch (self) {
    case 0: {
      return "=";
    }
    case 1: {
      return "!=";
    }
    case 2: {
      return "=~";
    }
    default: {
      return "!~";
    }
  }
}
function _M0FP211dsju_2dsudo10moonpromql15check__matchers(metric, matchers, findings) {
  if (metric === "" && matchers.len === 0) {
    _M0MPC15array5Array4pushGlE(findings, _M0FP211dsju_2dsudo10moonpromql15check__matchersN6recordS4926);
  }
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < matchers.len) {
      if (i < 0 || i >= matchers.len) {
        $panic();
      }
      const m = matchers.buf[i];
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j < i) {
          let _tmp$3;
          if (j < 0 || j >= matchers.len) {
            $panic();
          }
          if (matchers.buf[j].name === m.name) {
            if (j < 0 || j >= matchers.len) {
              $panic();
            }
            _tmp$3 = _M0IP211dsju_2dsudo10moonpromql7MatchOpPB2Eq5equal(matchers.buf[j].op, m.op);
          } else {
            _tmp$3 = false;
          }
          if (_tmp$3) {
            _M0MPC15array5Array4pushGlE(findings, new _M0TP211dsju_2dsudo10moonpromql11LintFinding("DUPLICATE_MATCHER", 1, `Duplicate matcher on label '${m.name}' with operator ${_M0MP211dsju_2dsudo10moonpromql7MatchOp6symbol(m.op)}.`, "Consolidate duplicate label matchers or combine with regex alternation."));
            break;
          }
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if ((_M0IP211dsju_2dsudo10moonpromql7MatchOpPB2Eq5equal(m.op, 2) || _M0IP211dsju_2dsudo10moonpromql7MatchOpPB2Eq5equal(m.op, 3)) && (m.value === ".*" || m.value === ".+")) {
        _M0MPC15array5Array4pushGlE(findings, new _M0TP211dsju_2dsudo10moonpromql11LintFinding("UNBOUNDED_REGEX", 1, `Label matcher ${m.name}${_M0MP211dsju_2dsudo10moonpromql7MatchOp6symbol(m.op)}\"${m.value}\" matches nearly all label values and hurts TSDB index efficiency.`, "Remove redundant wildcard regex or replace with exact != \"\" check."));
      }
      if (_M0IP211dsju_2dsudo10moonpromql7MatchOpPB2Eq5equal(m.op, 2) && (!_M0MPC16string6String8contains(m.value, _M0FP211dsju_2dsudo10moonpromql15check__matchersN6recordS4927) && (!_M0MPC16string6String8contains(m.value, _M0FP211dsju_2dsudo10moonpromql15check__matchersN6recordS4928) && (!_M0MPC16string6String8contains(m.value, _M0FP211dsju_2dsudo10moonpromql15check__matchersN6recordS4929) && (!_M0MPC16string6String8contains(m.value, _M0FP211dsju_2dsudo10moonpromql15check__matchersN6recordS4930) && (!_M0MPC16string6String8contains(m.value, _M0FP211dsju_2dsudo10moonpromql15check__matchersN6recordS4931) && (!_M0MPC16string6String8contains(m.value, _M0FP211dsju_2dsudo10moonpromql15check__matchersN6recordS4932) && (!_M0MPC16string6String8contains(m.value, _M0FP211dsju_2dsudo10moonpromql15check__matchersN6recordS4933) && !_M0MPC16string6String8contains(m.value, _M0FP211dsju_2dsudo10moonpromql15check__matchersN6recordS4934))))))))) {
        _M0MPC15array5Array4pushGlE(findings, new _M0TP211dsju_2dsudo10moonpromql11LintFinding("REGEX_CAN_BE_EXACT", 0, `Regex matcher ${m.name}=~\"${m.value}\" contains no regex metacharacters.`, `Use exact equality ${m.name}=\"${m.value}\" for faster lookup.`));
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP211dsju_2dsudo10moonpromql10lint__walk(expr, inside_rate_fn, findings) {
  let _tmp = expr;
  _L: while (true) {
    const expr$2 = _tmp;
    switch (expr$2.$tag) {
      case 0: {
        return;
      }
      case 1: {
        return;
      }
      case 9: {
        const _ParenExpr = expr$2;
        const _inner = _ParenExpr._0;
        _tmp = _inner;
        continue _L;
      }
      case 5: {
        const _UnaryExpr = expr$2;
        const _inner$2 = _UnaryExpr._1;
        _tmp = _inner$2;
        continue _L;
      }
      case 2: {
        const _VectorSelector = expr$2;
        const _metric = _VectorSelector._0;
        const _matchers = _VectorSelector._1;
        _M0FP211dsju_2dsudo10moonpromql15check__matchers(_metric, _matchers, findings);
        if (!inside_rate_fn && _M0FP211dsju_2dsudo10moonpromql17is__counter__name(_metric)) {
          _M0MPC15array5Array4pushGlE(findings, new _M0TP211dsju_2dsudo10moonpromql11LintFinding("COUNTER_WITHOUT_RATE", 1, `Counter metric '${_metric}' is queried directly without rate(), irate(), or increase().`, `Wrap with rate(${_metric}[5m]) or increase(${_metric}[5m]).`));
          return;
        } else {
          return;
        }
      }
      case 3: {
        const _MatrixSelector = expr$2;
        const _metric$2 = _MatrixSelector._0;
        const _matchers$2 = _MatrixSelector._1;
        _M0FP211dsju_2dsudo10moonpromql15check__matchers(_metric$2, _matchers$2, findings);
        return;
      }
      case 4: {
        const _SubqueryExpr = expr$2;
        const _inner$3 = _SubqueryExpr._0;
        const _range_ms = _SubqueryExpr._1;
        if (BigInt.asIntN(64, _range_ms) > BigInt.asIntN(64, 86400000n)) {
          _M0MPC15array5Array4pushGlE(findings, new _M0TP211dsju_2dsudo10moonpromql11LintFinding("WIDE_SUBQUERY_RANGE", 1, `Subquery range ${_M0FP211dsju_2dsudo10moonpromql16format__duration(_range_ms)} exceeds 24h and can cause high memory/CPU load on Prometheus.`, "Use a recording rule instead of ad-hoc wide subqueries."));
        }
        _tmp = _inner$3;
        continue _L;
      }
      case 6: {
        const _BinaryExpr = expr$2;
        const _op = _BinaryExpr._0;
        const _lhs = _BinaryExpr._1;
        const _rhs = _BinaryExpr._2;
        if (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op, 3)) {
          if (_rhs.$tag === 0) {
            const _NumberLiteral = _rhs;
            const _v = _NumberLiteral._0;
            if (_v === 0) {
              _M0MPC15array5Array4pushGlE(findings, _M0FP211dsju_2dsudo10moonpromql10lint__walkN6recordS4943);
            }
          }
        }
        if (_M0IP211dsju_2dsudo10moonpromql5BinOpPB2Eq5equal(_op, 6)) {
          if (_rhs.$tag === 0) {
            const _NumberLiteral = _rhs;
            const _v = _NumberLiteral._0;
            if (_v !== _M0MPC16double6Double5floor(_v)) {
              _M0MPC15array5Array4pushGlE(findings, new _M0TP211dsju_2dsudo10moonpromql11LintFinding("FLOAT_EXACT_EQUALITY", 0, `Exact equality (==) against non-integer float ${String(_v)} is fragile due to IEEE-754 rounding.`, "Use a range threshold (> / <) or abs(x - target) < eps."));
            }
          }
        }
        _M0FP211dsju_2dsudo10moonpromql10lint__walk(_lhs, inside_rate_fn, findings);
        _tmp = _rhs;
        continue _L;
      }
      case 7: {
        const _AggregateExpr = expr$2;
        const _inner$4 = _AggregateExpr._1;
        const _param = _AggregateExpr._2;
        if (_param === undefined) {
        } else {
          const _Some = _param;
          const _p = _Some;
          _M0FP211dsju_2dsudo10moonpromql10lint__walk(_p, false, findings);
        }
        _tmp = _inner$4;
        continue _L;
      }
      default: {
        const _CallExpr = expr$2;
        const _name = _CallExpr._0;
        const _args = _CallExpr._1;
        const is_rate = _name === "rate" || (_name === "irate" || (_name === "increase" || (_name === "resets" || _name === "changes")));
        if ((_name === "rate" || _name === "increase") && _args.len === 1) {
          if (0 >= _args.len) {
            $panic();
          }
          const _bind = _args.buf[0];
          if (_bind.$tag === 3) {
            const _MatrixSelector$2 = _bind;
            const _range_ms$2 = _MatrixSelector$2._2;
            if (BigInt.asIntN(64, _range_ms$2) < BigInt.asIntN(64, 60000n)) {
              _M0MPC15array5Array4pushGlE(findings, new _M0TP211dsju_2dsudo10moonpromql11LintFinding("SHORT_RATE_WINDOW", 1, `${_name}() window ${_M0FP211dsju_2dsudo10moonpromql16format__duration(_range_ms$2)} is shorter than 1m and may miss scrapes (< 2 samples).`, "Use at least 4x your scrape interval (typically [2m] or [5m])."));
            }
          }
        }
        if (_name === "irate" && _args.len === 1) {
          if (0 >= _args.len) {
            $panic();
          }
          const _bind = _args.buf[0];
          if (_bind.$tag === 3) {
            const _MatrixSelector$2 = _bind;
            const _range_ms$2 = _MatrixSelector$2._2;
            if (BigInt.asIntN(64, _range_ms$2) > BigInt.asIntN(64, 600000n)) {
              _M0MPC15array5Array4pushGlE(findings, new _M0TP211dsju_2dsudo10moonpromql11LintFinding("IRATE_LARGE_WINDOW", 0, `irate() only uses the last two samples; window ${_M0FP211dsju_2dsudo10moonpromql16format__duration(_range_ms$2)} is unnecessarily large.`, "Use rate() for long-window trends, or reduce irate() range to [2m]-[5m]."));
            }
          }
        }
        if (_name === "histogram_quantile" && _args.len === 2) {
          if (1 >= _args.len) {
            $panic();
          }
          const _bind = _args.buf[1];
          if (_bind.$tag === 7) {
            const _AggregateExpr$2 = _bind;
            const _x = _AggregateExpr$2._0;
            if (_x === 0) {
              const _x$2 = _AggregateExpr$2._3;
              switch (_x$2.$tag) {
                case 1: {
                  const _By = _x$2;
                  const _lbls = _By._0;
                  if (!_M0MPC15array5Array8containsGsE(_lbls, "le")) {
                    _M0MPC15array5Array4pushGlE(findings, _M0FP211dsju_2dsudo10moonpromql10lint__walkN6recordS4944);
                  }
                  break;
                }
                case 0: {
                  _M0MPC15array5Array4pushGlE(findings, _M0FP211dsju_2dsudo10moonpromql10lint__walkN6recordS4945);
                  break;
                }
              }
            }
          }
        }
        let _tmp$2 = 0;
        while (true) {
          const i = _tmp$2;
          if (i < _args.len) {
            if (i < 0 || i >= _args.len) {
              $panic();
            }
            _M0FP211dsju_2dsudo10moonpromql10lint__walk(_args.buf[i], is_rate || inside_rate_fn, findings);
            _tmp$2 = i + 1 | 0;
            continue;
          } else {
            return;
          }
        }
      }
    }
  }
}
function _M0FP211dsju_2dsudo10moonpromql10lint__expr(expr) {
  const findings = new _M0TPB5ArrayGRP211dsju_2dsudo10moonpromql11LintFindingE([], 0);
  _M0FP211dsju_2dsudo10moonpromql10lint__walk(expr, false, findings);
  return findings;
}
function _M0IP211dsju_2dsudo10moonpromql10ParseErrorPB4Show6output(self, logger) {
  const _ParseError = self;
  const _pos = _ParseError._0;
  const _msg = _ParseError._1;
  logger.method_table.method_0(logger.self, `ParseError at offset ${_M0MPC13int3Int18to__string_2einner(_pos, 10)}: ${_msg}`);
}
function _M0FP211dsju_2dsudo10moonpromql12json__escape(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          const _p = "\\\"";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 13: {
          const _p$4 = "\\r";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 9: {
          const _p$5 = "\\t";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  return buf.val;
}
function _M0FP211dsju_2dsudo10moonpromql17json__prom__float(v) {
  return v !== v ? "\"NaN\"" : v > _M0FPB18double__max__value ? "\"+Inf\"" : v < _M0FPB18double__min__value ? "\"-Inf\"" : _M0FP211dsju_2dsudo10moonpromql12json__escape(String(v));
}
function _M0FP211dsju_2dsudo10moonpromql12json__labels(labels) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < labels.pairs.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      const _bind = labels.pairs;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _p = _M0FP211dsju_2dsudo10moonpromql12json__escape(_bind.buf[i].name);
      buf.val = `${buf.val}${_p}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 58);
      const _bind$2 = labels.pairs;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const _p$2 = _M0FP211dsju_2dsudo10moonpromql12json__escape(_bind$2.buf[i].value);
      buf.val = `${buf.val}${_p$2}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
  return buf.val;
}
function _M0FP211dsju_2dsudo10moonpromql21value__to__prom__json(val, ts_ms) {
  const ts_sec = String($f64_convert_i64(BigInt.asIntN(64, ts_ms)) / 1000);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"status\":\"success\",\"data\":{";
  buf.val = `${buf.val}${_p}`;
  switch (val.$tag) {
    case 0: {
      const _Scalar = val;
      const _v = _Scalar._0;
      const _p$2 = "\"resultType\":\"scalar\",\"result\":[";
      buf.val = `${buf.val}${_p$2}`;
      buf.val = `${buf.val}${ts_sec}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      const _p$3 = _M0FP211dsju_2dsudo10moonpromql17json__prom__float(_v);
      buf.val = `${buf.val}${_p$3}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
      break;
    }
    case 1: {
      const _StrVal = val;
      const _s = _StrVal._0;
      const _p$4 = "\"resultType\":\"string\",\"result\":[";
      buf.val = `${buf.val}${_p$4}`;
      buf.val = `${buf.val}${ts_sec}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      const _p$5 = _M0FP211dsju_2dsudo10moonpromql12json__escape(_s);
      buf.val = `${buf.val}${_p$5}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
      break;
    }
    case 2: {
      const _Vector = val;
      const _vs = _Vector._0;
      const _p$6 = "\"resultType\":\"vector\",\"result\":[";
      buf.val = `${buf.val}${_p$6}`;
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < _vs.len) {
          if (i > 0) {
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
          }
          if (i < 0 || i >= _vs.len) {
            $panic();
          }
          const s = _vs.buf[i];
          const _p$7 = "{\"metric\":";
          buf.val = `${buf.val}${_p$7}`;
          const _p$8 = _M0FP211dsju_2dsudo10moonpromql12json__labels(s.labels);
          buf.val = `${buf.val}${_p$8}`;
          const _p$9 = ",\"value\":[";
          buf.val = `${buf.val}${_p$9}`;
          buf.val = `${buf.val}${ts_sec}`;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
          const _p$10 = _M0FP211dsju_2dsudo10moonpromql17json__prom__float(s.value);
          buf.val = `${buf.val}${_p$10}`;
          const _p$11 = "]}";
          buf.val = `${buf.val}${_p$11}`;
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
      break;
    }
    default: {
      const _Matrix = val;
      const _ms = _Matrix._0;
      const _p$7 = "\"resultType\":\"matrix\",\"result\":[";
      buf.val = `${buf.val}${_p$7}`;
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < _ms.len) {
          if (i > 0) {
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
          }
          if (i < 0 || i >= _ms.len) {
            $panic();
          }
          const m = _ms.buf[i];
          const _p$8 = "{\"metric\":";
          buf.val = `${buf.val}${_p$8}`;
          const _p$9 = _M0FP211dsju_2dsudo10moonpromql12json__labels(m.labels);
          buf.val = `${buf.val}${_p$9}`;
          const _p$10 = ",\"values\":[";
          buf.val = `${buf.val}${_p$10}`;
          let _tmp$3 = 0;
          while (true) {
            const j = _tmp$3;
            if (j < m.samples.len) {
              if (j > 0) {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              }
              const _bind = m.samples;
              if (j < 0 || j >= _bind.len) {
                $panic();
              }
              const pt = _bind.buf[j];
              const pt_ts = String($f64_convert_i64(BigInt.asIntN(64, pt.ts_ms)) / 1000);
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
              buf.val = `${buf.val}${pt_ts}`;
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              const _p$11 = _M0FP211dsju_2dsudo10moonpromql17json__prom__float(pt.value);
              buf.val = `${buf.val}${_p$11}`;
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
              _tmp$3 = j + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _p$11 = "]}";
          buf.val = `${buf.val}${_p$11}`;
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
    }
  }
  const _p$8 = "}}";
  buf.val = `${buf.val}${_p$8}`;
  return buf.val;
}
function _M0FP211dsju_2dsudo10moonpromql24lint__findings__to__json(findings) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < findings.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      if (i < 0 || i >= findings.len) {
        $panic();
      }
      const f = findings.buf[i];
      const _bind = f.severity;
      let sev;
      switch (_bind) {
        case 0: {
          sev = "info";
          break;
        }
        case 1: {
          sev = "warning";
          break;
        }
        default: {
          sev = "error";
        }
      }
      const _p = "{\"code\":";
      buf.val = `${buf.val}${_p}`;
      const _p$2 = _M0FP211dsju_2dsudo10moonpromql12json__escape(f.code);
      buf.val = `${buf.val}${_p$2}`;
      const _p$3 = ",\"severity\":";
      buf.val = `${buf.val}${_p$3}`;
      const _p$4 = _M0FP211dsju_2dsudo10moonpromql12json__escape(sev);
      buf.val = `${buf.val}${_p$4}`;
      const _p$5 = ",\"message\":";
      buf.val = `${buf.val}${_p$5}`;
      const _p$6 = _M0FP211dsju_2dsudo10moonpromql12json__escape(f.message);
      buf.val = `${buf.val}${_p$6}`;
      const _p$7 = ",\"suggestion\":";
      buf.val = `${buf.val}${_p$7}`;
      const _p$8 = _M0FP211dsju_2dsudo10moonpromql12json__escape(f.suggestion);
      buf.val = `${buf.val}${_p$8}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
  return buf.val;
}
function _M0IP211dsju_2dsudo10moonpromql9EvalErrorPB4Show6output(self, logger) {
  const _EvalError = self;
  const _msg = _EvalError._0;
  logger.method_table.method_0(logger.self, `EvalError: ${_msg}`);
}
function _M0MP211dsju_2dsudo10moonpromql5BinOp6symbol(self) {
  switch (self) {
    case 0: {
      return "+";
    }
    case 1: {
      return "-";
    }
    case 2: {
      return "*";
    }
    case 3: {
      return "/";
    }
    case 4: {
      return "%";
    }
    case 5: {
      return "^";
    }
    case 6: {
      return "==";
    }
    case 7: {
      return "!=";
    }
    case 8: {
      return "<";
    }
    case 9: {
      return "<=";
    }
    case 10: {
      return ">";
    }
    case 11: {
      return ">=";
    }
    case 12: {
      return "and";
    }
    case 13: {
      return "or";
    }
    default: {
      return "unless";
    }
  }
}
function _M0MP211dsju_2dsudo10moonpromql5AggOp7keyword(self) {
  switch (self) {
    case 0: {
      return "sum";
    }
    case 1: {
      return "min";
    }
    case 2: {
      return "max";
    }
    case 3: {
      return "avg";
    }
    case 4: {
      return "count";
    }
    case 5: {
      return "stddev";
    }
    case 6: {
      return "stdvar";
    }
    case 7: {
      return "topk";
    }
    case 8: {
      return "bottomk";
    }
    case 9: {
      return "quantile";
    }
    case 10: {
      return "count_values";
    }
    default: {
      return "group";
    }
  }
}
function _M0FP211dsju_2dsudo10moonpromql14escape__string(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          const _p = "\\\"";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 9: {
          const _p$4 = "\\t";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP211dsju_2dsudo10moonpromql16format__matchers(metric, matchers) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  buf.val = `${buf.val}${metric}`;
  if (matchers.len > 0) {
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < matchers.len) {
        if (i > 0) {
          const _p = ", ";
          buf.val = `${buf.val}${_p}`;
        }
        if (i < 0 || i >= matchers.len) {
          $panic();
        }
        const m = matchers.buf[i];
        const _p = m.name;
        buf.val = `${buf.val}${_p}`;
        const _p$2 = _M0MP211dsju_2dsudo10moonpromql7MatchOp6symbol(m.op);
        buf.val = `${buf.val}${_p$2}`;
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
        const _p$3 = _M0FP211dsju_2dsudo10moonpromql14escape__string(m.value);
        buf.val = `${buf.val}${_p$3}`;
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
  }
  return buf.val;
}
function _M0FP211dsju_2dsudo10moonpromql17format__modifiers(offset_ms, at_ms) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  if (at_ms === undefined) {
  } else {
    const _Some = at_ms;
    const _ts = _Some;
    if (BigInt.asUintN(64, _ts) === BigInt.asUintN(64, _M0FP211dsju_2dsudo10moonpromql19at__start__sentinel)) {
      const _p = " @ start()";
      buf.val = `${buf.val}${_p}`;
    } else {
      if (BigInt.asUintN(64, _ts) === BigInt.asUintN(64, _M0FP211dsju_2dsudo10moonpromql17at__end__sentinel)) {
        const _p = " @ end()";
        buf.val = `${buf.val}${_p}`;
      } else {
        const _p = " @ ";
        buf.val = `${buf.val}${_p}`;
        if (1000n === 0n) {
          $panic();
        }
        const _p$2 = _M0MPC15int645Int6418to__string_2einner(BigInt.asUintN(64, BigInt.asIntN(64, _ts) / BigInt.asIntN(64, 1000n)), 10);
        buf.val = `${buf.val}${_p$2}`;
      }
    }
  }
  if (BigInt.asUintN(64, offset_ms) !== BigInt.asUintN(64, 0n)) {
    const _p = " offset ";
    buf.val = `${buf.val}${_p}`;
    const _p$2 = _M0FP211dsju_2dsudo10moonpromql16format__duration(offset_ms);
    buf.val = `${buf.val}${_p$2}`;
  }
  return buf.val;
}
function _M0FP211dsju_2dsudo10moonpromql12format__expr(expr) {
  switch (expr.$tag) {
    case 0: {
      const _NumberLiteral = expr;
      const _v = _NumberLiteral._0;
      return String(_v);
    }
    case 1: {
      const _StringLiteral = expr;
      const _s = _StringLiteral._0;
      return `\"${_M0FP211dsju_2dsudo10moonpromql14escape__string(_s)}\"`;
    }
    case 2: {
      const _VectorSelector = expr;
      const _metric = _VectorSelector._0;
      const _matchers = _VectorSelector._1;
      const _offset_ms = _VectorSelector._2;
      const _at_ms = _VectorSelector._3;
      return `${_M0FP211dsju_2dsudo10moonpromql16format__matchers(_metric, _matchers)}${_M0FP211dsju_2dsudo10moonpromql17format__modifiers(_offset_ms, _at_ms)}`;
    }
    case 3: {
      const _MatrixSelector = expr;
      const _metric$2 = _MatrixSelector._0;
      const _matchers$2 = _MatrixSelector._1;
      const _range_ms = _MatrixSelector._2;
      const _offset_ms$2 = _MatrixSelector._3;
      const _at_ms$2 = _MatrixSelector._4;
      return `${_M0FP211dsju_2dsudo10moonpromql16format__matchers(_metric$2, _matchers$2)}[${_M0FP211dsju_2dsudo10moonpromql16format__duration(_range_ms)}]${_M0FP211dsju_2dsudo10moonpromql17format__modifiers(_offset_ms$2, _at_ms$2)}`;
    }
    case 4: {
      const _SubqueryExpr = expr;
      const _inner = _SubqueryExpr._0;
      const _range_ms$2 = _SubqueryExpr._1;
      const _step_ms = _SubqueryExpr._2;
      const _offset_ms$3 = _SubqueryExpr._3;
      const _at_ms$3 = _SubqueryExpr._4;
      const step_part = BigInt.asIntN(64, _step_ms) > BigInt.asIntN(64, 0n) ? _M0FP211dsju_2dsudo10moonpromql16format__duration(_step_ms) : "";
      return `${_M0FP211dsju_2dsudo10moonpromql12format__expr(_inner)}[${_M0FP211dsju_2dsudo10moonpromql16format__duration(_range_ms$2)}:${step_part}]${_M0FP211dsju_2dsudo10moonpromql17format__modifiers(_offset_ms$3, _at_ms$3)}`;
    }
    case 5: {
      const _UnaryExpr = expr;
      const _op = _UnaryExpr._0;
      const _inner$2 = _UnaryExpr._1;
      let s;
      if (_op === 0) {
        s = "+";
      } else {
        s = "-";
      }
      return `${s}${_M0FP211dsju_2dsudo10moonpromql12format__expr(_inner$2)}`;
    }
    case 6: {
      const _BinaryExpr = expr;
      const _op$2 = _BinaryExpr._0;
      const _lhs = _BinaryExpr._1;
      const _rhs = _BinaryExpr._2;
      const _m = _BinaryExpr._3;
      const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = _M0FP211dsju_2dsudo10moonpromql12format__expr(_lhs);
      buf.val = `${buf.val}${_p}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
      const _p$2 = _M0MP211dsju_2dsudo10moonpromql5BinOp6symbol(_op$2);
      buf.val = `${buf.val}${_p$2}`;
      if (_m.return_bool) {
        const _p$3 = " bool";
        buf.val = `${buf.val}${_p$3}`;
      }
      if (_m.on) {
        const _p$3 = " on(";
        buf.val = `${buf.val}${_p$3}`;
        const _p$4 = _M0FP211dsju_2dsudo10moonpromql13join__strings(_m.matching_labels, ", ");
        buf.val = `${buf.val}${_p$4}`;
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 41);
      } else {
        if (_m.matching_labels.len > 0) {
          const _p$3 = " ignoring(";
          buf.val = `${buf.val}${_p$3}`;
          const _p$4 = _M0FP211dsju_2dsudo10moonpromql13join__strings(_m.matching_labels, ", ");
          buf.val = `${buf.val}${_p$4}`;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 41);
        }
      }
      const _bind = _m.card;
      switch (_bind) {
        case 1: {
          const _p$3 = " group_left(";
          buf.val = `${buf.val}${_p$3}`;
          const _p$4 = _M0FP211dsju_2dsudo10moonpromql13join__strings(_m.include_labels, ", ");
          buf.val = `${buf.val}${_p$4}`;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 41);
          break;
        }
        case 2: {
          const _p$5 = " group_right(";
          buf.val = `${buf.val}${_p$5}`;
          const _p$6 = _M0FP211dsju_2dsudo10moonpromql13join__strings(_m.include_labels, ", ");
          buf.val = `${buf.val}${_p$6}`;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 41);
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
      const _p$7 = _M0FP211dsju_2dsudo10moonpromql12format__expr(_rhs);
      buf.val = `${buf.val}${_p$7}`;
      return buf.val;
    }
    case 7: {
      const _AggregateExpr = expr;
      const _op$3 = _AggregateExpr._0;
      const _inner$3 = _AggregateExpr._1;
      const _param = _AggregateExpr._2;
      const _grouping = _AggregateExpr._3;
      const buf$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$8 = _M0MP211dsju_2dsudo10moonpromql5AggOp7keyword(_op$3);
      buf$2.val = `${buf$2.val}${_p$8}`;
      switch (_grouping.$tag) {
        case 1: {
          const _By = _grouping;
          const _labels = _By._0;
          const _p$9 = " by (";
          buf$2.val = `${buf$2.val}${_p$9}`;
          const _p$10 = _M0FP211dsju_2dsudo10moonpromql13join__strings(_labels, ", ");
          buf$2.val = `${buf$2.val}${_p$10}`;
          _M0IPB13StringBuilderPB6Logger11write__char(buf$2, 41);
          break;
        }
        case 2: {
          const _Without = _grouping;
          const _labels$2 = _Without._0;
          const _p$11 = " without (";
          buf$2.val = `${buf$2.val}${_p$11}`;
          const _p$12 = _M0FP211dsju_2dsudo10moonpromql13join__strings(_labels$2, ", ");
          buf$2.val = `${buf$2.val}${_p$12}`;
          _M0IPB13StringBuilderPB6Logger11write__char(buf$2, 41);
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf$2, 40);
      if (_param === undefined) {
      } else {
        const _Some = _param;
        const _p$13 = _Some;
        const _p$14 = _M0FP211dsju_2dsudo10moonpromql12format__expr(_p$13);
        buf$2.val = `${buf$2.val}${_p$14}`;
        const _p$15 = ", ";
        buf$2.val = `${buf$2.val}${_p$15}`;
      }
      const _p$13 = _M0FP211dsju_2dsudo10moonpromql12format__expr(_inner$3);
      buf$2.val = `${buf$2.val}${_p$13}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf$2, 41);
      return buf$2.val;
    }
    case 8: {
      const _CallExpr = expr;
      const _name = _CallExpr._0;
      const _args = _CallExpr._1;
      const formatted = new _M0TPB5ArrayGsE([], 0);
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < _args.len) {
          if (i < 0 || i >= _args.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGlE(formatted, _M0FP211dsju_2dsudo10moonpromql12format__expr(_args.buf[i]));
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return `${_name}(${_M0FP211dsju_2dsudo10moonpromql13join__strings(formatted, ", ")})`;
    }
    default: {
      const _ParenExpr = expr;
      const _inner$4 = _ParenExpr._0;
      return `(${_M0FP211dsju_2dsudo10moonpromql12format__expr(_inner$4)})`;
    }
  }
}
function _M0FP311dsju_2dsudo10moonpromql8web__api3esc(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          const _p = "\\\"";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 13: {
          const _p$4 = "\\r";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 9: {
          const _p$5 = "\\t";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  return buf.val;
}
function _M0FP311dsju_2dsudo10moonpromql8web__api19split__input__lines(text) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const chars = _M0MPC16string6String9to__array(text);
  let start = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < chars.len) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      if (chars.buf[i] === 10) {
        let end;
        let _tmp$2;
        if (i > start) {
          const _bind = i - 1 | 0;
          if (_bind < 0 || _bind >= chars.len) {
            $panic();
          }
          _tmp$2 = chars.buf[_bind] === 13;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          end = i - 1 | 0;
        } else {
          end = i;
        }
        const _bind = start;
        const _bind$2 = chars.len;
        const _bind$3 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
        const _bind$4 = end < 0 ? 0 : end > _bind$2 ? _bind$2 : end;
        _M0MPC15array5Array4pushGlE(out, _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$3, _bind$4 > _bind$3 ? _bind$4 : _bind$3)));
        start = i + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (start < chars.len) {
    let end;
    const _bind = chars.len - 1 | 0;
    if (_bind < 0 || _bind >= chars.len) {
      $panic();
    }
    if (chars.buf[_bind] === 13) {
      end = chars.len - 1 | 0;
    } else {
      end = chars.len;
    }
    const _bind$2 = start;
    const _bind$3 = chars.len;
    const _bind$4 = _bind$2 < 0 ? 0 : _bind$2 > _bind$3 ? _bind$3 : _bind$2;
    const _bind$5 = end < 0 ? 0 : end > _bind$3 ? _bind$3 : end;
    _M0MPC15array5Array4pushGlE(out, _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$4, _bind$5 > _bind$4 ? _bind$5 : _bind$4)));
  }
  return out;
}
function _M0FP311dsju_2dsudo10moonpromql8web__api15inspect__promql(query) {
  let _try_err;
  _L: {
    const _bind = _M0FP211dsju_2dsudo10moonpromql5parse(query);
    let ast;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      ast = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const formatted = _M0FP211dsju_2dsudo10moonpromql12format__expr(ast);
    const optimized = _M0FP211dsju_2dsudo10moonpromql12format__expr(_M0FP211dsju_2dsudo10moonpromql14optimize__expr(ast));
    const c = _M0FP211dsju_2dsudo10moonpromql19analyze__complexity(ast);
    const findings = _M0FP211dsju_2dsudo10moonpromql10lint__expr(ast);
    const lint_json = _M0FP211dsju_2dsudo10moonpromql24lint__findings__to__json(findings);
    return `{\"ok\":true,\"formatted\":${_M0FP311dsju_2dsudo10moonpromql8web__api3esc(formatted)},\"optimized\":${_M0FP311dsju_2dsudo10moonpromql8web__api3esc(optimized)},\"complexity\":{\"nodes\":${_M0MPC13int3Int18to__string_2einner(c.node_count, 10)},\"depth\":${_M0MPC13int3Int18to__string_2einner(c.max_depth, 10)},\"selectors\":${_M0MPC13int3Int18to__string_2einner(c.selector_count, 10)},\"regexMatchers\":${_M0MPC13int3Int18to__string_2einner(c.regex_matcher_count, 10)},\"subqueries\":${_M0MPC13int3Int18to__string_2einner(c.subquery_count, 10)}},\"lint\":${lint_json}}`;
  }
  return `{\"ok\":false,\"error\":${_M0FP311dsju_2dsudo10moonpromql8web__api3esc(_M0IP016_24default__implPB4Show10to__stringGRP211dsju_2dsudo10moonpromql10ParseErrorE(_try_err))}}`;
}
function _M0FP311dsju_2dsudo10moonpromql8web__api20eval__promql__series(series_text, interval_ms, query, eval_ts_ms) {
  let _try_err;
  _L: {
    const db = _M0MP211dsju_2dsudo10moonpromql4Tsdb3new();
    const lines = _M0FP311dsju_2dsudo10moonpromql8web__api19split__input__lines(series_text);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < lines.len) {
        const _tmp$2 = BigInt.asUintN(64, BigInt(interval_ms));
        if (i < 0 || i >= lines.len) {
          $panic();
        }
        const _bind = _M0MP211dsju_2dsudo10moonpromql4Tsdb18load__prom__series(db, _tmp$2, lines.buf[i]);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind = _M0FP211dsju_2dsudo10moonpromql14query__instant(db, query, BigInt.asUintN(64, BigInt(eval_ts_ms)), undefined, undefined, undefined);
    let val;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      val = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    return _M0FP211dsju_2dsudo10moonpromql21value__to__prom__json(val, BigInt.asUintN(64, BigInt(eval_ts_ms)));
  }
  return `{\"status\":\"error\",\"error\":${_M0FP311dsju_2dsudo10moonpromql8web__api3esc(_M0IPC15error5ErrorPB4Show10to__string(_try_err))}}`;
}
function _M0FP311dsju_2dsudo10moonpromql8web__api27eval__promql__range__series(series_text, interval_ms, query, start_ms, end_ms, step_ms) {
  let _try_err;
  _L: {
    const db = _M0MP211dsju_2dsudo10moonpromql4Tsdb3new();
    const lines = _M0FP311dsju_2dsudo10moonpromql8web__api19split__input__lines(series_text);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < lines.len) {
        const _tmp$2 = BigInt.asUintN(64, BigInt(interval_ms));
        if (i < 0 || i >= lines.len) {
          $panic();
        }
        const _bind = _M0MP211dsju_2dsudo10moonpromql4Tsdb18load__prom__series(db, _tmp$2, lines.buf[i]);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind = _M0FP211dsju_2dsudo10moonpromql5parse(query);
    let ast;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      ast = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = _M0FP211dsju_2dsudo10moonpromql11eval__range(db, ast, BigInt.asUintN(64, BigInt(start_ms)), BigInt.asUintN(64, BigInt(end_ms)), BigInt.asUintN(64, BigInt(step_ms)), undefined, undefined, undefined);
    let matrix;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      matrix = _ok._0;
    } else {
      const _err = _bind$2;
      _try_err = _err._0;
      break _L;
    }
    return _M0FP211dsju_2dsudo10moonpromql21value__to__prom__json(new _M0DTP211dsju_2dsudo10moonpromql5Value6Matrix(matrix), BigInt.asUintN(64, BigInt(end_ms)));
  }
  return `{\"status\":\"error\",\"error\":${_M0FP311dsju_2dsudo10moonpromql8web__api3esc(_M0IPC15error5ErrorPB4Show10to__string(_try_err))}}`;
}
function _M0FP311dsju_2dsudo10moonpromql8web__api16run__yaml__suite(yaml_text) {
  let _try_err;
  _L: {
    const _bind = _M0FP211dsju_2dsudo10moonpromql19run__promtool__yaml("playground_suite", yaml_text, undefined, undefined);
    let rep;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      rep = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"ok\":true,\"passed\":";
    buf.val = `${buf.val}${_p}`;
    const _p$2 = _M0MPC13int3Int18to__string_2einner(rep.passed, 10);
    buf.val = `${buf.val}${_p$2}`;
    const _p$3 = ",\"failed\":";
    buf.val = `${buf.val}${_p$3}`;
    const _p$4 = _M0MPC13int3Int18to__string_2einner(rep.failed, 10);
    buf.val = `${buf.val}${_p$4}`;
    const _p$5 = ",\"failures\":[";
    buf.val = `${buf.val}${_p$5}`;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < rep.failures.len) {
        if (i > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
        }
        const _bind$2 = rep.failures;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        const _p$6 = _M0FP311dsju_2dsudo10moonpromql8web__api3esc(_bind$2.buf[i]);
        buf.val = `${buf.val}${_p$6}`;
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$6 = "]}";
    buf.val = `${buf.val}${_p$6}`;
    return buf.val;
  }
  return `{\"ok\":false,\"error\":${_M0FP311dsju_2dsudo10moonpromql8web__api3esc(_M0IPC15error5ErrorPB4Show10to__string(_try_err))}}`;
}
export { _M0FP311dsju_2dsudo10moonpromql8web__api15inspect__promql as inspect_promql, _M0FP311dsju_2dsudo10moonpromql8web__api20eval__promql__series as eval_promql_series, _M0FP311dsju_2dsudo10moonpromql8web__api27eval__promql__range__series as eval_promql_range_series, _M0FP311dsju_2dsudo10moonpromql8web__api16run__yaml__suite as run_yaml_suite }
