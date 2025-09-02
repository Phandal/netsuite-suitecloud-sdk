define(['./VerificationSignature'], function(VerificationSignature) {
  /**
   *
   * @protected
   * @constructor
   */
  function Verification() {
    /**
     * @type {boolean | null}
    */
    this.verified = undefined;

    /**
     * @type {VerificationSignature[] | null}
     */
    this.signatures = undefined;
  }

  return new Verification();
});
