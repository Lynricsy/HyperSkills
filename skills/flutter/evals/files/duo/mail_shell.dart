import 'package:material_ui/material_ui.dart';

class MailShell extends StatelessWidget {
  const MailShell({super.key, required this.list, required this.detail});
  final Widget list;
  final Widget detail;

  @override
  Widget build(BuildContext context) {
    final media = MediaQuery.of(context);
    final folds = MediaQuery.displayFeaturesOf(context);
    final usable = media.size.width - media.padding.left * 2;

    // Two panes only when the device reports a fold.
    if (folds.isEmpty) return list;
    return Row(
      children: [
        SizedBox(width: usable / 2, child: list),
        SizedBox(width: usable / 2, child: detail),
      ],
    );
  }
}
