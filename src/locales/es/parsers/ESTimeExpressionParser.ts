import { ParsingContext } from "../../../chrono";
import { ParsingComponents } from "../../../results";
import { AbstractTimeExpressionParser } from "../../../common/parsers/AbstractTimeExpressionParser";

const AM_PM_HOUR_GROUP = 6;

export default class ESTimeExpressionParser extends AbstractTimeExpressionParser {
    primaryPrefix(): string {
        return "(?:(?:aslas|deslas|las?|al?|de|del)\\s*)?";
    }

    followingPhase(): string {
        return "\\s*(?:\\-|\\–|\\~|\\〜|a(?:l)?(?:\\s*las?)?|\\?)\\s*";
    }

    extractPrimaryTimeComponents(context: ParsingContext, match: RegExpMatchArray): null | ParsingComponents {
        // The "a" in "de 8 a 10" joins the two hours, it isn't short for "am"
        const remainingText = context.text.substring(match.index + match[0].length);
        if (match[AM_PM_HOUR_GROUP]?.toLowerCase() == "a" && remainingText.match(/^\s+(?:las?\s+)?\d/i)) {
            match[AM_PM_HOUR_GROUP] = undefined;
            match[0] = match[0].replace(/\s*a$/i, "");
        }

        return super.extractPrimaryTimeComponents(context, match);
    }
}
