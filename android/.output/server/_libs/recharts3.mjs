import { f as formatAxisMap, i as XAxis, n as generateCategoricalChart, r as YAxis } from "./recharts~SnacksTab-D1C8YCBB~ReportsTab-BqfBBEYf~DashboardTab-De45xKv1+[...].mjs";
import { t as Line } from "./recharts2.mjs";
//#region node_modules/recharts/es6/chart/LineChart.js
/**
* @fileOverview Line Chart
*/
var LineChart = generateCategoricalChart({
	chartName: "LineChart",
	GraphicalChild: Line,
	axisComponents: [{
		axisType: "xAxis",
		AxisComp: XAxis
	}, {
		axisType: "yAxis",
		AxisComp: YAxis
	}],
	formatAxisMap
});
//#endregion
export { LineChart as t };
